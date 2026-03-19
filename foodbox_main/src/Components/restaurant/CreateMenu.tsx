import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage, useFormikContext } from "formik";
import * as Yup from "yup";
import axiosInstance from '../../utils/axiosInstance';
import { MenuItem } from "../../utils";

interface CreateMenuProps {
  onBack: () => void;
  initialValues?: MenuItem;
}

interface MenuFormValues {
  restaurant_id: string;
  dish_name: string;
  description: string;
  price: number | string | "";
  category: string;
  discount: number | string | "";
  discounted_price: number | string | "";
  preparation_time: number | string | "";
  is_veg: number;
}

const validationSchema = Yup.object().shape({
  dish_name: Yup.string().required("Dish name is required"),
  price: Yup.number().typeError("Price must be a number").required("Price is required"),
  category: Yup.string().required("Category is required"),
  discount: Yup.number()
    .typeError("Discount must be a number")
    .min(0, "Discount cannot be negative")
    .max(100, "Discount cannot exceed 100")
    .nullable(),
  discounted_price: Yup.number().nullable(),
  preparation_time: Yup.number().min(0, "Preparation time cannot be negative").nullable(),
});

// Return a number, never string
const handleDiscountedPrice = (price: number, discount: number) => {
  return Math.round(price - (price * discount) / 100);
};

// Watches price/discount changes to update discounted_price
const DiscountWatcher: React.FC = () => {
  const { values, setFieldValue } = useFormikContext<MenuFormValues>();
  useEffect(() => {
    const priceNum = parseFloat(values.price as any) || 0;
    const discountNum = parseFloat(values.discount as any) || 0;
    setFieldValue("discounted_price", handleDiscountedPrice(priceNum, discountNum));
  }, [values.price, values.discount, setFieldValue]);
  return null;
};

const CreateMenu: React.FC<CreateMenuProps> = ({ onBack, initialValues }) => {
  const [dishImg, setDishImg] = useState<File | null>(null);
  const restaurantId = localStorage.getItem("restaurant_id") || "";

  const formInitialValues: MenuFormValues = initialValues
    ? {
        ...initialValues,
        price: initialValues.price ?? "",
        discount: initialValues.discount ?? "",
        discounted_price: initialValues.discounted_price ?? "",
        preparation_time: initialValues.preparation_time ?? "",
        is_veg: initialValues.is_veg === 1 ? 1 : 0,
      }
    : {
        restaurant_id: restaurantId,
        dish_name: "",
        description: "",
        price: "",
        category: "",
        discount: "",
        discounted_price: "",
        preparation_time: "",
        is_veg: 1,
      };

  const handleSubmit = async (values: MenuFormValues, { setSubmitting, setErrors }: any) => {
    try {
      //Normalize values to always send numbers
      const normalizedValues = {
        ...values,
        price: Number(values.price) || 0,
        discount: values.discount === "" ? 0 : Number(values.discount),
        discounted_price: handleDiscountedPrice(
          Number(values.price) || 0,
          values.discount === "" ? 0 : Number(values.discount)
        ),
        preparation_time: Number(values.preparation_time) || 0,
      };

      const formData = new FormData();
      Object.entries(normalizedValues).forEach(([key, value]) => {
        if (key !== "dish_img") formData.append(key, String(value ?? ""));
      });

      if (dishImg) {
        formData.append("dish_img", dishImg);
      }

      if (initialValues) {
        await axiosInstance.put(
          `menu/${initialValues.menu_id}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      } else {
        await axiosInstance.post(`menu/createmenu`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      onBack();
    } catch (err) {
      setErrors({ submit: "Failed to save menu item." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{initialValues ? "Edit Menu" : "Create Menu"}</h2>
        <button
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-xl text-sm"
          onClick={onBack}
        >
          ⬅ Back to Menu
        </button>
      </div>

      <Formik
        initialValues={formInitialValues}
        validationSchema={validationSchema}
        enableReinitialize
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, values, setFieldValue }) => (
          <Form className="grid grid-cols-1 gap-4 max-w-xl bg-white p-6 rounded-lg shadow-md">
            <DiscountWatcher />

            <Field name="dish_name" placeholder="Dish Name *" className="border p-2 rounded-md w-full" />
            <ErrorMessage name="dish_name" component="div" className="text-red-600 text-sm" />

            <Field as="textarea" name="description" placeholder="Description" className="border p-2 rounded-md w-full" />

            <Field name="price">
              {({ field }: any) => (
                <input {...field} type="number" placeholder="Price *" className="border p-2 rounded-md w-full" />
              )}
            </Field>
            <ErrorMessage name="price" component="div" className="text-red-600 text-sm" />

            <Field name="discount">
              {({ field }: any) => (
                <input {...field} type="number" placeholder="Discount (%)" className="border p-2 rounded-md w-full" />
              )}
            </Field>
            <ErrorMessage name="discount" component="div" className="text-red-600 text-sm" />

            <Field
              name="discounted_price"
              type="number"
              readOnly
              className="border p-2 rounded-md w-full bg-gray-100"
            />
            <ErrorMessage name="discounted_price" component="div" className="text-red-600 text-sm" />

            <Field
              name="preparation_time"
              type="number"
              placeholder="Preparation Time (minutes)"
              className="border p-2 rounded-md w-full"
            />
            <ErrorMessage name="preparation_time" component="div" className="text-red-600 text-sm" />

            <Field as="select" name="category" className="border p-2 rounded-md w-full">
              <option value="">Select Category *</option>
              <option value="Starter/Appetizer">Starter/Appetizer</option>
              <option value="Main Course">Main Course</option>
              <option value="Desserts">Desserts</option>
              <option value="Beverages / Drinks">Beverages / Drinks</option>
              <option value="Soups & Salads">Soups & Salads</option>
              <option value="Fast Food">Fast Food</option>
              <option value="Kids Special">Kids Special</option>
              <option value="Combos / Thali">Combos / Thali</option>
            </Field>
            <ErrorMessage name="category" component="div" className="text-red-600 text-sm" />

            <label className="flex items-center gap-2">
              <Field name="is_veg">
                {({ field }: any) => (
                  <input
                    type="checkbox"
                    checked={Number(values.is_veg) === 1}
                    onChange={(e) => setFieldValue("is_veg", e.target.checked ? 1 : 0)}
                    className="accent-[#e52b34]"
                  />
                )}
              </Field>
              Veg
            </label>

            <input type="file" accept="image/*" onChange={(e) => setDishImg(e.target.files?.[0] || null)} />

            {(errors as any).submit && <div className="text-red-600">{(errors as any).submit}</div>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#e52b34] text-white py-2 px-4 rounded-md hover:bg-red-700 transition"
            >
              {isSubmitting ? (initialValues ? "Updating..." : "Saving...") : initialValues ? "Update Menu" : "Save Menu"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CreateMenu;
