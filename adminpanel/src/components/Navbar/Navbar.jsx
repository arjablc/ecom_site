import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { IoFastFoodOutline } from "react-icons/io5";
import { IoIosLogOut } from "react-icons/io";
import { logout } from "../../store/authSlice";
import "./Navbar.css";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.adminAuth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/admin/login");
  };

  return (
    <div className="navbar">
      <div className="navbarContainer">
        <div className="navIcon">
          <div className="navLogo">
            <IoFastFoodOutline size={50} />
            <span> Foodie Haven</span>
          </div>
          <p>Admin Panel</p>
        </div>
        <div className="navProfile">
          <div className="admin-user-info">
            <span className="admin-name">{user?.name || user?.email || "Admin"}</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <IoIosLogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
      <div className="seperator"></div>
    </div>
  );
};

export default Navbar;
