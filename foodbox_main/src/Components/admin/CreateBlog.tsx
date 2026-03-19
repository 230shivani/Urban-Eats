import React from "react";
import { toast } from "react-toastify";
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import * as Yup from "yup";
import axiosInstance from '../../utils/axiosInstance';
import { blogItem } from "../../utils";

interface CreateBlogProps {
  onBack: () => void;
  initialValues?: blogItem;
}

const getValidationSchema = (isEdit: boolean) =>
  Yup.object().shape({
    title: Yup.string().required("Title is required"),
    blogtext: Yup.string().required("Blog text is required"),
    author: Yup.string().required("Author is required"),
    tags: Yup.string().nullable(),
    category_name: Yup.string().nullable(),
    restaurant_id: Yup.string().nullable(),
    blog_img: Yup.mixed()
      .nullable()
      .when([], () =>
        isEdit
          ? Yup.mixed().nullable()
          : Yup.mixed().required("Blog image is required")
      )
      .test(
        "fileType",
        "Only image files allowed",
        (v) => !v || v instanceof File
      ),
  });

const CreateBlog: React.FC<CreateBlogProps> = ({ onBack, initialValues }) => {
  const isEdit = Boolean(initialValues);
  const formInitial = initialValues
    ? {
        title: initialValues.title,
        blogtext: initialValues.blogtext,
        author: initialValues.author,
        tags: initialValues.tags || "",
        category_name: initialValues.category_name || "",
        restaurant_id:initialValues.restaurant_id || "",
        blog_img: null as File | null,
      }
    : {
        title: "",
        blogtext: "",
        author: "",
        tags: "",
        category_name: "",
        restaurant_id:"",
        blog_img: null as File | null,
      };
  const handleSubmit = async (
    values: typeof formInitial,
    { setSubmitting, setStatus }: FormikHelpers<typeof formInitial>
  ) => {
    let data = new FormData();
    console.log(values);
    data.append("title", values.title);
    data.append("blogtext", values.blogtext);
    data.append("author", values.author);
    data.append("tags", values.tags);
    data.append("category_name", values.category_name);
    data.append("restaurant_id",values.restaurant_id);

    if (values.blog_img) {
      data.append("blog_img", values.blog_img);
    } else if (initialValues) {
      // if editing and user didn't provide a new file, optionally send existing path
      data.append("blog_img", initialValues.blog_img || "");
    }

    try {
      const token = localStorage.getItem("token");
      // const baseURL = import.meta.env.VITE_API_BASE_URL;
      const headers: Record<string, string> = {
        "Content-Type": "multipart/form-data",
      };
      if (token) headers["x-access-token"] = token;
      if (isEdit) {
        await axiosInstance.put(
          `blogs/blog/${initialValues!.blogid}`,
          data,
          { headers }
        );
        toast.success("Blog updated successfully", {
          position: "top-right",
        });
      } else {
        await axiosInstance.post(`blogs/addblog`, data, {
          headers,
        });
        toast.success("Blog added successfully", {
          position: "top-right",
        });
      }
      onBack();
    } catch (err: any) {
      console.error(err);
      setStatus(err.response?.data?.message || 'Save failed');
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="space-y-8 p-6 bg-white rounded-lg shadow-md max-w-3xl mx-auto">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">
          {isEdit ? "Edit Blog" : "Create Blog"}
        </h2>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md text-sm"
        >
          ← Back
        </button>
      </div>

      <Formik
        initialValues={formInitial}
        validationSchema={getValidationSchema(isEdit)}
        enableReinitialize
        onSubmit={handleSubmit}
      >
        {({ setFieldValue, isSubmitting, values, status }) => (
          <Form className="grid grid-cols-1 gap-6">
            {/* Title */}
            <div className="flex flex-col">
              <label className="font-medium">
                Title<span className="text-red-500">*</span>
              </label>
              <Field
                name="title"
                type="text"
                className="mt-1 p-2 border rounded-md focus:ring focus:ring-red-300"
              />
              <ErrorMessage
                name="title"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            {/* Blog Text */}
            <div className="flex flex-col">
              <label className="font-medium">
                Content<span className="text-red-500">*</span>
              </label>
              <Field
                as="textarea"
                name="blogtext"
                rows={8}
                className="mt-1 p-2 border rounded-md focus:ring focus:ring-red-300 resize-y"
              />
              <ErrorMessage
                name="blogtext"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            {/* Author */}
            <div className="flex flex-col">
              <label className="font-medium">
                Author<span className="text-red-500">*</span>
              </label>
              <Field
                name="author"
                type="text"
                className="mt-1 p-2 border rounded-md focus:ring focus:ring-red-300"
              />
              <ErrorMessage
                name="author"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            {/* Category */}
            <div className="flex flex-col">
              <label className="font-medium">Category</label>
              <Field
                name="category_name"
                type="text"
                className="mt-1 p-2 border rounded-md focus:ring focus:ring-red-300"
              />
            </div>

            <div className="flex flex-col">
              <label className="font-medium">Restaurant ID</label>
              <Field
                name="restaurant_id"
                type="text"
                className="mt-1 p-2 border rounded-md focus:ring focus:ring-red-300"
              />
            </div>            

            {/* Tags */}
            <div className="flex flex-col">
              <label className="font-medium">Tags</label>
              <Field
                name="tags"
                type="text"
                placeholder="separate the tags with space"
                className="mt-1 p-2 border rounded-md focus:ring focus:ring-red-300"
              />
            </div>

            {/* Blog Image Upload */}
            <div className="flex flex-col">
              <label className="font-medium">
                Blog Image {isEdit ? "(leave blank to keep existing)" : <span className="text-red-500">*</span>}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setFieldValue("blog_img", e.currentTarget.files?.[0] || null)
                }
                className="mt-1 p-2 border rounded-md focus:ring focus:ring-red-300"
              />
              <ErrorMessage
                name="blog_img"
                component="div"
                className="text-red-500 text-xs mt-1"
              />

              {values.blog_img && (
                <img
                  src={URL.createObjectURL(values.blog_img)}
                  alt="Preview"
                  className="mt-2 w-32 h-32 object-cover rounded-md border"
                />
              )}

              {!values.blog_img && isEdit && initialValues?.blog_img && (
                <div className="mt-2">
                  <img
                    src={`${import.meta.env.VITE_API_BASE_URL}${
                      initialValues.blog_img
                    }`}
                    alt="Existing"
                    className="w-32 h-32 object-cover rounded-md border"
                  />
                </div>
              )}
            </div>

            {/* Submit Error & Button */}
            <div className="text-right">
              {status && (
                <div className="text-red-500 text-sm mb-2">{status}</div>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#d92332] hover:bg-[#bb1e2b] text-white font-semibold px-6 py-3 rounded-md transition"
              >
                {isSubmitting
                  ? isEdit
                    ? "Updating..."
                    : "Saving..."
                  : isEdit
                  ? "Update Blog"
                  : "Save Blog"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CreateBlog;
