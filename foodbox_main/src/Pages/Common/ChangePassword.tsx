import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axiosInstance from '../../utils/axiosInstance';
import Breadcrumb from '../../Components/shared/BreadCrumb';
import { useNavigate } from 'react-router-dom';
import RestaurantDashbaordNavigation from '../../Components/restaurant/RestaurantDashbaordNavigation';
import UserDashboardNavigation from '../../Components/user/UserDashboardNavigation';
import AdminDashboardNavigation from '../../Components/admin/AdminDashboardNavigation';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const ChangePassword: React.FC = () => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const userType = localStorage.getItem('userType');
  const userId = localStorage.getItem('userid');
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    current_password: Yup.string().required('Current password is required'),
    new_password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('New password is required'),
    confirm_password: Yup.string()
      .oneOf([Yup.ref('new_password')], 'Passwords must match')
      .required('Confirm password is required'),
  });

  const handleSubmit = async (values: any, { setSubmitting, setStatus }: any) => {
    try {
      await axiosInstance.put(`users/changepassword`, {
        userid: userId,
        oldPassword: values.current_password,
        newPassword: values.new_password,
      });

      setStatus({ success: 'Password changed successfully.' });
      navigate('/');
    } catch (error: any) {
      setStatus({ error: error.response?.data?.message || 'Failed to change password.' });
    } finally {
      setSubmitting(false);
    }
  };

  // Common styles for input and icon container
  const inputStyle = {
    width: '100%',
    padding: '0.5rem 2.5rem 0.5rem 0.5rem', // right padding to avoid overlap with icon
    borderRadius: '0.375rem',
    border: '1px solid #d1d5db', // Tailwind gray-300
    fontSize: '1rem',
    height: '3rem', // 48px (h-12)
    boxSizing: 'border-box' as const,
  };

  const iconStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    right: '0.75rem',
    transform: 'translateY(-50%)',
    cursor: 'pointer',
    color: '#6b7280', // Tailwind gray-500
  };

  return (
    <>
      <Breadcrumb title="Change Password" paths={[{ name: 'Home', url: '/' }, { name: 'Change Password' }]} />

      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="mx-auto px-4 xl:px-12 max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-8">
            {userType === 'restaurant' ? (
              <RestaurantDashbaordNavigation />
            ) : userType === 'admin' ? (
              <AdminDashboardNavigation />
            ) : (
              <UserDashboardNavigation />
            )}

            <main className="w-full lg:w-3/4 bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 capitalize">Change Password</h2>

              <Formik
                initialValues={{
                  current_password: '',
                  new_password: '',
                  confirm_password: '',
                }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting, status }) => (
                  <Form className="space-y-5 max-w-lg">
                    {/* Current Password */}
                    <div className="relative">
                      <label className="block font-medium mb-1">Current Password</label>
                      <Field
                        type={showCurrentPassword ? 'text' : 'password'}
                        name="current_password"
                        style={inputStyle}
                      />
                      <span
                        style={iconStyle}
                        onClick={() => setShowCurrentPassword((prev) => !prev)}
                        aria-label={showCurrentPassword ? 'Hide current password' : 'Show current password'}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') setShowCurrentPassword((prev) => !prev);
                        }}
                      >
                        {showCurrentPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                      </span>
                      <ErrorMessage name="current_password" component="div" className="text-red-600 text-sm" />
                    </div>

                    {/* New Password */}
                    <div className="relative">
                      <label className="block font-medium mb-1">New Password</label>
                      <Field
                        type={showNewPassword ? 'text' : 'password'}
                        name="new_password"
                        style={inputStyle}
                      />
                      <span
                        style={iconStyle}
                        onClick={() => setShowNewPassword((prev) => !prev)}
                        aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') setShowNewPassword((prev) => !prev);
                        }}
                      >
                        {showNewPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                      </span>
                      <ErrorMessage name="new_password" component="div" className="text-red-600 text-sm" />
                    </div>

                    {/* Confirm New Password */}
                    <div className="relative">
                      <label className="block font-medium mb-1">Confirm New Password</label>
                      <Field
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirm_password"
                        style={inputStyle}
                      />
                      <span
                        style={iconStyle}
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') setShowConfirmPassword((prev) => !prev);
                        }}
                      >
                        {showConfirmPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                      </span>
                      <ErrorMessage name="confirm_password" component="div" className="text-red-600 text-sm" />
                    </div>

                    {/* Success or Error Message */}
                    {status?.success && (
                      <div className="text-green-600 bg-green-100 p-2 rounded">{status.success}</div>
                    )}
                    {status?.error && (
                      <div className="text-red-600 bg-red-100 p-2 rounded">{status.error}</div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#e52b34] text-white px-6 py-2 rounded hover:bg-red-700 transition"
                    >
                      {isSubmitting ? 'Updating...' : 'Update Password'}
                    </button>
                  </Form>
                )}
              </Formik>
            </main>
          </div>
        </div>
      </section>
    </>
  );
};

export default ChangePassword;
