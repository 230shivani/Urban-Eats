import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "../Components/shared/ProtectedRoute";
import AdminDashboard from "../Pages/Admin/AdminDashboard";
import AllOrders from "../Pages/Admin/AllOrders";
import AllMenu from "../Pages/Admin/AllMenu";
import AllAddress from "../Pages/Admin/AllAdress";
import Cities from "../Pages/Admin/Cities";
import Testimonials from "../Pages/Admin/Testimonials";
import VenueList from "../Pages/Admin/VenueList";
import CategoryManagement from "../Pages/Admin/AllCategory";
import Users from "../Pages/Admin/Users";
import StatsAndReport from "../Pages/Admin/StatsAndReport";
import Settings from "../Pages/Admin/AllSettings";
import AllCoupons from "../Pages/Admin/AllCoupons";
import Faqs from "../Pages/Admin/FAQs";
import OrderDetailsAdminPage from "../Components/admin/OrderDetailsAdminPage";
import Teams from "../Pages/Admin/Teams";
import Restaurants from "../Pages/Admin/Restaurants";
import AllFeedback from "../Pages/Admin/AllFeedback";
import ComplaintsPage from "../Pages/Admin/Complaints";
import FontSettings from "../Pages/Admin/FontSettings";
import Contacts from "../Pages/Admin/Contacts";
import AdminProfileSettings from "../Pages/Admin/AdminProfileSettings";
import AdminBlogs from "../Pages/Admin/AdminBlogs";
import AdminReviews from "../Pages/Admin/AdminReviews";

const AdminRoutes: React.FC = () => (
  
  <Suspense fallback={<div>Loading admin...</div>}>
    <Routes>
      <Route
        path="/font-settings"
        element={
          <ProtectedRoute requiredRole="admin">
            <FontSettings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin-reviews"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminReviews />
          </ProtectedRoute>
        }
      />      
      <Route
        path="/teams"
        element={
          <ProtectedRoute requiredRole="admin">
            <Teams />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admindashboard"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin-profile-settings"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminProfileSettings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/all-feedback"
        element={
          <ProtectedRoute requiredRole="admin">
            <AllFeedback />
          </ProtectedRoute>
        }
      />

      <Route
        path="/contacts"
        element={
          <ProtectedRoute requiredRole="admin">
            <Contacts />
          </ProtectedRoute>
        }
      />

      <Route
        path="/category"
        element={
          <ProtectedRoute requiredRole="admin">
            <CategoryManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute requiredRole="admin">
            <Settings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/FAQs"
        element={
          <ProtectedRoute requiredRole="admin">
            <Faqs />
          </ProtectedRoute>
        }
      />

      <Route
        path="/coupons"
        element={
          <ProtectedRoute requiredRole="admin">
            <AllCoupons />
          </ProtectedRoute>
        }
      />

      <Route
        path="/cities"
        element={
          <ProtectedRoute requiredRole="admin">
            <Cities />
          </ProtectedRoute>
        }
      />
      <Route
        path="/testimonials"
        element={
          <ProtectedRoute requiredRole="admin">
            <Testimonials />
          </ProtectedRoute>
        }
      />
      <Route
        path="/venues"
        element={
          <ProtectedRoute requiredRole="admin">
            <VenueList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/users"
        element={
          <ProtectedRoute requiredRole="admin">
            <Users />
          </ProtectedRoute>
        }
      />
      <Route
        path="/all-orders"
        element={
          <ProtectedRoute requiredRole="admin">
            <AllOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/all-menu"
        element={
          <ProtectedRoute requiredRole="admin">
            <AllMenu />
          </ProtectedRoute>
        }
      />
      <Route
        path="/adminrestaurants"
        element={
          <ProtectedRoute requiredRole="admin">
            <Restaurants />
          </ProtectedRoute>
        }
      />
      <Route
        path="/all-address"
        element={
          <ProtectedRoute requiredRole="admin">
            <AllAddress />
          </ProtectedRoute>
        }
      />

      <Route
        path="/stats"
        element={
          <ProtectedRoute requiredRole="admin">
            <StatsAndReport />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/complaints"
        element={
          <ProtectedRoute requiredRole="admin">
            <ComplaintsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders/orderdetailsadmin/:order_id"
        element={
          <ProtectedRoute requiredRole="admin">
            <OrderDetailsAdminPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin-blogs"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminBlogs />
          </ProtectedRoute>
        }
      />
    </Routes>
  </Suspense>
);

export default AdminRoutes;
