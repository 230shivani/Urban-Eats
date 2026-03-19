import React, { lazy, Suspense, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import "open-iconic/font/css/open-iconic-bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "react-toastify/dist/ReactToastify.css";
import axiosInstance from "./utils/axiosInstance";
import { useDispatch } from "react-redux";
import { restoreFromStorage, AppDispatch } from "./store";
import CookiePolicy from "./Pages/Common/CookiePolicy";
import Home from "./Pages/Common/Home";
import NavbarSwitcher from "./Components/shared/NavbarSwitcher";
import Footer from "./Components/shared/Footer";
import Login from "./Pages/Common/Login";
import RegisterUser from "./Pages/Users/RegisterUser";
import RegisterRestaurant from "./Pages/Restaurant/RegisterRestaurant";
import About from "./Pages/Common/About";
import Menu from "./Pages/Users/Menu";
import Blogs from "./Pages/Common/Blogs";
import Contact from "./Pages/Common/Contact";
import ForgotPassword from "./Pages/Common/ForgotPassword";
import TermOfUse from "./Pages/Common/TermOfUse";
import DeleteAccount from "./Pages/Common/DeleteAccount";
import ChangePassword from "./Pages/Common/ChangePassword";
import RestaurantsList from "./Pages/Common/RestaurantsList";
import RestaurantDetail from "./Pages/Common/RestaurantDetail";
import ItemDetails from "./Pages/Common/ItemDetails";
import Complaint from './Pages/Common/Complaint';
import ProtectedRoute from "./Components/shared/ProtectedRoute";
import MobileNavbar from "./Components/shared/MobileNavbar";
import PageNotFoundError from "./Pages/Common/PageNotFoundError";
import FAQ from "./Pages/Common/FAQ";
import PrivacyPolicy from "./Pages/Common/PrivacyPolicy";
import RefundPolicy from "./Pages/Common/RefundPolicy";
import { ToastContainer } from "react-toastify";
import OurTeam from "./Pages/Common/OurTeam";
import FoodSafetyCompliance from "./Pages/Common/FoodSafetyCompliance";
import OurDishes from "./Components/restaurant/OurDishes";
import ScrollToTop from "./Components/shared/ScrollToTop";
import OnlineStatus from "./Components/shared/OnlineStatus";
import useUserType from "./hooks/useUserType";
import BlogDetails from "./Pages/Common/BlogDetails";

const UserRoutes = lazy(() => import("./bundls/UserRoutes")); 
const RestaurantRoutes = lazy(() => import("./bundls/RestaurantRoutes"));
const AdminRoutes = lazy(() => import("./bundls/AdminRoutes"));

const App: React.FC = () => {
  const api: string = import.meta.env.VITE_API_BASE_URL;
  const callApiQsList = async () => {
    try {
      const url = api + "settings/allsettings";
      await axiosInstance.get(url);
    } catch (error) {
      console.log(error);
    }
  };

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(restoreFromStorage());
  }, [dispatch]);

  useEffect(() => {
    setInterval(() => callApiQsList(), 30000);
  });
 const userType = useUserType();
  return (
    <>
      <ScrollToTop />
      <div className="hidden lg:block">
        <NavbarSwitcher />
      </div>

      <div className="block lg:hidden">
        <MobileNavbar />
      </div>
      <OnlineStatus />
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/term-of-use" element={<TermOfUse />} />
          <Route path="/restaurants" element={<RestaurantsList />} />
          <Route path="/ourteam" element={<OurTeam />} />
          <Route path="/faq" element={<FAQ />} />
          <Route
            path="/food-safety-compliance"
            element={<FoodSafetyCompliance />}
          />
          <Route
            path="/restaurantdetails/:restaurantName/:restaurantId"
            element={<RestaurantDetail />}
          />
          <Route path="/ourdishes" element={<OurDishes />} />
          <Route path="/dish/:menu_id" element={<ItemDetails />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/blogdetails/:blogName/:blogId" element={<BlogDetails />}/>
          <Route path="/complaints" element={<Complaint />} />
          <Route path="/complaints/new" element={<Complaint />} />

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<RegisterUser />} />
          <Route path="/register-restaurant" element={<RegisterRestaurant />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          {/* protected routes    */}
          <Route
            path="/change-password"
            element={
              <ProtectedRoute>
                <ChangePassword />
              </ProtectedRoute>
            }
          />
          <Route
            path="/delete-account"
            element={
              <ProtectedRoute>
                <DeleteAccount />
              </ProtectedRoute>
            }
          />
          
          {/* Lazy-loaded bundles */}
          {userType === "admin" && (
            <Route path="/*" element={<AdminRoutes />} />
          )}

          {userType === "restaurant" && (
            <Route path="/*" element={<RestaurantRoutes />} />
          )}

          {userType === "user" && <Route path="/*" element={<UserRoutes />} />}
          <Route path="*" element={<PageNotFoundError />} />
        </Routes>
      </Suspense>
      <ToastContainer position="top-right" autoClose={3000} />
      <Footer />
    </>
  );
};

export default App;
