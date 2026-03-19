import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "../Components/shared/ProtectedRoute";
import UserComplaintsPage from "../Pages/Users/Complaints";
import UserProfileSettings from "../Pages/Users/UserProfileSettings";
import OrderDetail from "../Components/user/OrderDetail";
import Checkout from "../Components/user/Checkout";
import Favourites from "../Pages/Users/Favourites";
import Cart from "../Pages/Users/Cart";
import Dashboard from "../Pages/Users/Dashboard";
import OrderSuccessfull from "../Components/user/OrderSuccessfull";
import MyOrders from "../Pages/Users/MyOrders";
import UserAddress from "../Pages/Users/UserAddress";

const UserRoutes: React.FC = () => (
  <Suspense fallback={<div>Loading user...</div>}>
    <Routes>
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute requiredRole="user">
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user-profile-settings"
        element={
          <ProtectedRoute requiredRole="user">
            <UserProfileSettings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cart"
        element={
          <ProtectedRoute requiredRole="user">
            <Cart />
          </ProtectedRoute>
        }
      />
      <Route
        path="/favourites"
        element={
          <ProtectedRoute requiredRole="user">
            <Favourites />
          </ProtectedRoute>
        }
      />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute requiredRole="user">
            <Checkout />
          </ProtectedRoute>
        }
      />
      <Route
        path="/myorders"
        element={
          <ProtectedRoute requiredRole="user">
            <MyOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/order-details/:order_id"
        element={
          <ProtectedRoute requiredRole="user">
            <OrderDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/myaddress"
        element={
          <ProtectedRoute requiredRole="user">
            <UserAddress />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orderplacedsuccessfully/:orderId"
        element={
          <ProtectedRoute requiredRole="user">
            <OrderSuccessfull />
          </ProtectedRoute>
        }
      />

      <Route
        path="/complaints"
        element={
          <ProtectedRoute requiredRole="user">
            <UserComplaintsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/myorders"
        element={
          <ProtectedRoute requiredRole="user">
            <MyOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/myaddress"
        element={
          <ProtectedRoute requiredRole="user">
            <UserAddress />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orderplacedsuccessfully/:orderId"
        element={
          <ProtectedRoute requiredRole="user">
            <OrderSuccessfull />
          </ProtectedRoute>
        }
      />
    </Routes>
  </Suspense>
);

export default UserRoutes;
