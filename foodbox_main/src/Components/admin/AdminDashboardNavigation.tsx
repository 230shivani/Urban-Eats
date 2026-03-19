import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { logout } from "../../store/authSlice";
import { useEffect, useState } from "react";
import axiosInstance from '../../utils/axiosInstance';


const menuItems = [
  { label: 'Dashboard', path: '/admindashboard', icon: 'fas fa-user' },
  { label: 'Stats and Reports', path: '/stats', icon: 'fas fa-chart-line' },
  { label: 'Users', path: '/users', icon: 'fas fa-users' },
  { label: 'All Orders', path: '/all-orders', icon: 'fas fa-box' },
  { label: 'All Menu', path: '/all-menu', icon: 'fas fa-utensils' },
  { label: 'Restaurants', path: '/adminrestaurants', icon: 'fas fa-utensils' },
  { label: 'Category', path: '/category', icon: 'fas fa-list' },
  { label: 'Cities', path: '/cities', icon: 'fas fa-map-marker-alt' },
  { label: 'Testimonials', path: '/testimonials', icon: 'fas fa-comment-dots text-lg' },
  { label: 'Venues', path: '/venues', icon: 'fas fa-map-marker-alt' },
  { label: 'Complaints', path: '/admin/complaints', icon: 'fas fa-exclamation-triangle' },
  { label: 'Settings', path: '/settings', icon: 'fas fa-cog' },
  { label: 'Coupon', path: '/coupons', icon: 'fas fa-ticket-alt' },
  { label: 'Teams', path: '/teams', icon: 'fas fa-users-cog' },
  { label: 'FAQs', path: '/FAQs', icon: 'fa-solid fa-question' },
  { label: 'Feedback', path: '/all-feedback', icon: 'fas fa-comment-dots' },
  { label: 'Contacts', path: '/contacts', icon: 'fas fa-address-book' },
  { label: 'Font Settings', path: '/font-settings', icon: 'fas fa-font' },
  { label: 'Profile Settings', path: '/admin-profile-settings', icon: 'fas fa-cog' },
  { label: 'Blogs', path: '/admin-blogs', icon:"fas fa-blog"},
  { label: 'Reviews', path: '/admin-reviews', icon:"fas fa-comment-dots"},
];

const AdminDashboardNavigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const dispatch = useDispatch();
  const [complaintCount, setComplaintCount] = useState(0);
  
  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };
  
  useEffect(() => {
  const fetchComplaintCount = async () => {
    try {
      const response = await axiosInstance.get("complaints/count/unresolved");
      setComplaintCount(response.data.unresolvedCount);
    } catch (error) {
      console.error("Error fetching complaint count:", error);
    }
  };

  fetchComplaintCount();
}, []);

  return (
    <aside className="w-full lg:w-1/4 bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between max-h-[90vh] overflow-y-auto lg:sticky lg:top-8 hide-scrollbar">
      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Admin Panel</h3>
        <ul className="space-y-3">
          {menuItems.map(item => (
            <li key={item.path}>
              <button
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-4 px-5 py-3 rounded-xl text-left text-base transition ${location.pathname === item.path
                    ? 'bg-[#e52b34] text-white'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
              >
                <i className={`${item.icon} text-lg`}></i>
                {item.label}{item.label === "Complaints" && complaintCount > 0 && (
                <span
                className={`ml-auto text-sm px-2 py-1 rounded-full ${
                location.pathname === "/complaints"
                ? "bg-white text-red-500 border border-red-500"  
                : "bg-black text-white"                        
                }`}
                >
                {complaintCount}
                </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="mt-8 space-y-3 border-t border-gray-200 pt-6">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-5 py-3 text-base text-gray-700 hover:text-red-600 transition rounded-xl"
        >
          <i className="fas fa-sign-out-alt text-lg"></i> Logout
        </button>
        {/* <button
          onClick={handleDeleteAccount}
          className="w-full flex items-center gap-4 px-5 py-3 text-base text-red-600 hover:bg-red-50 hover:text-red-800 transition rounded-xl"
        >
          <i className="fas fa-trash text-lg"></i> Delete Account
        </button> */}
      </div>
    </aside>
  );
};

export default AdminDashboardNavigation;