import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "../Components/shared/ProtectedRoute";
import OrderDetailsRestaurantPage from "../Pages/Restaurant/OrderDetailsRestaurantPage";
import RestaurantDashboard from "../Components/restaurant/RestaurantDashboard";
import RestaurantProfile from "../Pages/Restaurant/RestaurantProfile";
import RestaurantChefs from "../Pages/Restaurant/RestaurantChefs";
import CreateMenu from "../Components/restaurant/CreateMenu";
import SalesCalculation from "../Components/restaurant/salescalculation";
import RestaurantStatsAndReport from "../Components/restaurant/RestaurantStatsAndReport";
import RestaurantProfileSettings from "../Pages/Restaurant/RestaurantProfileSettings";
import RestaurantAddress from "../Pages/Restaurant/RestaurantAddress";
import Orders from "../Pages/Restaurant/Orders";
import MyMenu from "../Pages/Restaurant/MyMenu";
import RestaurantBlogs from "../Pages/Restaurant/RestaurantBlogs";
import RestaurantReviews from "../Pages/Restaurant/RestaurantReviews";

const RestaurantRoutes: React.FC = () => (
  <Suspense fallback={<div>Loading restaurant...</div>}>
    <Routes>
      <Route
        path="/restaurant-chefs"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <RestaurantChefs />
          </ProtectedRoute>
        }
      />
      <Route
        path="/restaurant-profile"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <RestaurantProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/restaurant-profile-settings"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <RestaurantProfileSettings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/restaurant-venue"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <RestaurantAddress />
          </ProtectedRoute>
        }
      />

      <Route
        path="/restaurant-blogs"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <RestaurantBlogs />
          </ProtectedRoute>
        }
      />

      <Route
        path="/orders"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <Orders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-menu"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <MyMenu />
          </ProtectedRoute>
        }
      />
      <Route
        path="/createmenu"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <CreateMenu onBack={() => window.history.back()} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/restaurant/:id/sales"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <SalesCalculation />
          </ProtectedRoute>
        }
      />
      <Route
        path="/restaurant-dashboard"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <RestaurantDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/restaurant-venue"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <RestaurantAddress />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <Orders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders/orderdetailsrestaurant/:order_id"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <OrderDetailsRestaurantPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-menu"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <MyMenu />
          </ProtectedRoute>
        }
      />
      <Route
        path="/restaurant-chefs"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <RestaurantChefs />
          </ProtectedRoute>
        }
      />

      <Route
        path="/createmenu"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <CreateMenu onBack={() => window.history.back()} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/restaurant-statsandreport"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <RestaurantStatsAndReport />
          </ProtectedRoute>
        }
      />

      <Route
        path="/restaurant-reviews"
        element={
          <ProtectedRoute requiredRole="restaurant">
            <RestaurantReviews />
          </ProtectedRoute>
        }
      />
    </Routes>
  </Suspense>
);

export default RestaurantRoutes;
