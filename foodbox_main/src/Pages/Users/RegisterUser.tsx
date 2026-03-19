import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from '../../utils/axiosInstance';
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import Breadcrumb from "../../Components/shared/BreadCrumb";

const RegisterUser: React.FC = () => {
  const navigate = useNavigate();
  const [formError, setFormError] = useState("");

  const initialValues = {
    name: "",
    email: "",
    password: "",
    mobile: "",
    termsAccepted: false,
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    mobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Mobile must be 10 digits")
      .required("Mobile is required"),
    termsAccepted: Yup.bool().oneOf([true], "You must accept the terms of use"),
  });

  const handleSubmit = async (values: typeof initialValues) => {
    setFormError("");
    try {
      await axiosInstance.post(`users/adduser`, {
        name: values.name,
        email: values.email,
        password: values.password,
        mobile: values.mobile,
      });
      toast.success("User registered successfully!");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    }
  };

  return (
    <>
      <Breadcrumb
        title="Register User"
        paths={[{ name: "Home", url: "/" }, { name: "Register User" }]}
      />

      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
              Register New User
            </h2>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block mb-1 font-medium text-gray-700"
                    >
                      Name
                    </label>
                    <Field
                      type="text"
                      name="name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#e52b34] focus:outline-none"
                    />
                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block mb-1 font-medium text-gray-700"
                    >
                      Email
                    </label>
                    <Field
                      type="email"
                      name="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#e52b34] focus:outline-none"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="password"
                      className="block mb-1 font-medium text-gray-700"
                    >
                      Password
                    </label>
                    <Field
                      type="password"
                      name="password"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#e52b34] focus:outline-none"
                    />
                    <ErrorMessage
                      name="password"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mobile"
                      className="block mb-1 font-medium text-gray-700"
                    >
                      Mobile
                    </label>
                    <Field
                      type="text"
                      name="mobile"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#e52b34] focus:outline-none"
                    />
                    <ErrorMessage
                      name="mobile"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>
                  <div className="flex items-start">
                    <Field
                      type="checkbox"
                      name="termsAccepted"
                      className="mt-1 mr-2"
                    />
                    <label className="text-sm text-gray-700">
                      I accept the{" "}
                      <Link
                        to="/term-of-use"
                        className="text-[#e52b34] hover:underline"
                      >
                        Terms of Use
                      </Link>{" "}
                      and{" "}
                      <Link
                        to="/privacy-policy"
                        className="text-[#e52b34] hover:underline"
                      >
                        Privacy Policy
                      </Link>
                    </label>
                  </div>
                  <ErrorMessage
                    name="termsAccepted"
                    component="div"
                    className="text-red-600 text-sm mt-1"
                  />
                  {formError && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded text-sm">
                      {formError}
                    </div>
                  )}
                  <div className="text-center">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#e52b34] text-white py-2 px-4 rounded-md hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Registering..." : "Register"}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
            <div className="mt-6 text-center text-sm text-gray-700 space-y-2">
              <p>
                Already have an account?{" "}
                <Link to="/login" className="text-[#e52b34] hover:underline">
                  Login
                </Link>
              </p>
              <p>
                Want to register a restaurant?{" "}
                <Link
                  to="/register-restaurant"
                  className="text-[#e52b34] hover:underline"
                >
                  Register a Restaurant
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default RegisterUser;
