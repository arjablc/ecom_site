import "./App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import List from "./pages/List/List";
import Add from "./pages/Add/Add";
import Orders from "./pages/Orders/Orders";
import DashBoard from "./pages/Dashboard/Dashboard";
import Transactions from "./pages/Transactions/Transactions";
import Footer from "./components/Footer/Footer";
import AdminLogin from "./components/Login/AdminLogin";
import { loadAdminFromStorage } from "./store/authSlice";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.adminAuth.isAuthenticated);

  useEffect(() => {
    dispatch(loadAdminFromStorage());
  }, [dispatch]);

  if (!isAuthenticated) {
    return (
      <Router>
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="*" element={<Navigate to="/admin/login" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Navbar />
      <div className="appContent">
        <Sidebar />
        <Routes>
          <Route path="/admin/list" element={<List />} />
          <Route path="/admin/orders" element={<Orders />} />
          <Route path="/admin/add" element={<Add />} />
          <Route path="/admin/dashboard" element={<DashBoard />} />
          <Route path="/admin/transactions" element={<Transactions />} />
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
