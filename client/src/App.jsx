import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import React, { useEffect } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import Menu from "./pages/Menu/Menu.jsx";
import {
  getAllFoodCategories,
  getFoodItemByCategory,
} from "./store/MenuItemSlice.js";
import FoodDetail from "./pages/FoodDetail/FoodDetail.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import Checkout from "./pages/Checkout/Checkout.jsx";
import KhaltiPayment from "./components/KhaltiPayment/KhaltiPayment.jsx";
import OrderTracker from "./components/OrderTracker/OrderTracker.jsx";
import About from "./pages/About/About.jsx";
import AdminDashboard from "./Admin/AdminDashBoard/AdminDashBoard.jsx";
import AddItem from "./Admin/AddItem/AddItem.jsx";
import List from "./Admin/List/List.jsx";
function App() {
  const totalPrice = useSelector((state) => state.cart.totalPrice);
  const API_URL = "https://www.themealdb.com/api/json/v1/1/categories.php";
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllFoodCategories(API_URL));
  }, [dispatch]);

  // Admin route protection component
  const AdminRoute = ({ children }) => {
    const token = localStorage.getItem("adminToken");
    return token ? children : <Navigate to="/admin/login" replace />;
  };

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/foodDetail/:id" element={<FoodDetail />} />
      <Route path="/contact-us" element={<Contact />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/about-us" element={<About />} />
      <Route
        path="/paymentgateway"
        element={<KhaltiPayment amount={totalPrice} />}
      />
      <Route path="/ordertracker" element={<OrderTracker />} />
    </Routes>
  );
}

export default App;
