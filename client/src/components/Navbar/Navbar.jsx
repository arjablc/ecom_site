import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { IoBagCheck } from "react-icons/io5";
import { IoIosLogOut } from "react-icons/io";
import { IoFastFoodOutline } from "react-icons/io5";
import { CiSearch, CiShoppingCart } from "react-icons/ci";
import { useDispatch, useSelector } from "react-redux";
import {
  openSignUpModel,
  setTheActiveNavOptions,
} from "../../store/milaciousEvents";
import { logout, loadUserFromStorage } from "../../store/authSlice";
import { Link, NavLink, useNavigate } from "react-router-dom";
import SignUp from "../SignUp/SingUp.jsx";
import Login from "../Login/Login.jsx";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const navOption = useSelector((state) => state.events.activeNavOptions);
  const foodQuantity = useSelector((state) => state.cart.foodInCart.length);
  const token = useSelector((state) => state.authStore.token);
  const user = useSelector((state) => state.authStore.user);
  const [open, setOpen] = useState(false);

  // Load user from localStorage on initial render
  useEffect(() => {
    dispatch(loadUserFromStorage());
  }, [dispatch]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (open && !event.target.closest('.navbarProfile')) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <>
      <div className="navContainer">
        <NavLink to="/" style={{ textDecoration: "none", color: "black" }}>
          <div
            className="navIcon"
            onClick={() => dispatch(setTheActiveNavOptions("Home"))}
          >
            <img src="../../..//logo.png" alt="" />
          </div>
        </NavLink>

        <div className="navMenu">
          <ul className="navList">
            {["Home", "Menu", "About Us", "Contact Us"].map((item) => {
              const path =
                item === "Home"
                  ? "/"
                  : `/${item.toLowerCase().replace(/\s/g, "-")}`;

              return (
                <li key={item} className={navOption === item ? "active" : ""}>
                  <NavLink
                    to={path}
                    style={{ textDecoration: "none", color: "black" }}
                    onClick={() => dispatch(setTheActiveNavOptions(item))}
                  >
                    {item}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="navSearch">
          <div className="cart">
            <NavLink to="/cart">
              <CiShoppingCart size={30} />
            </NavLink>
            <span className="itemCount">{foodQuantity}</span>
          </div>

          <div className="authentication">
            {!token ? (
              <button
                className="signupBtn"
                type="button"
                onClick={() => dispatch(openSignUpModel(true))}
              >
                Sign Up
              </button>
            ) : (
              <div className="navbarProfile">
                <div className="profile">
                  <div className="profile-trigger" onClick={() => setOpen((prev) => !prev)}>
                    {user?.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="Profile"
                        className="profile-image"
                      />
                    ) : (
                      <div className="profile-placeholder">
                        {user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || "U"}
                      </div>
                    )}
                    <div className="profile-info">
                      <span className="profile-name">
                        {user?.name || user?.displayName || "User"}
                      </span>
                      <span className="profile-email">
                        {user?.email}
                      </span>
                    </div>
                    <svg 
                      className={`dropdown-arrow ${open ? 'open' : ''}`}
                      width="12" 
                      height="12" 
                      viewBox="0 0 12 12" 
                      fill="none"
                    >
                      <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  
                  {open && (
                    <div className="dropdown-menu">
                      <div className="dropdown-header">
                        <div className="dropdown-user-info">
                          <p className="dropdown-name">{user?.name || user?.displayName || "User"}</p>
                          <p className="dropdown-email">{user?.email}</p>
                        </div>
                      </div>
                      <div className="dropdown-divider"></div>
                      <Link to="/cart" className="dropdown-item" onClick={() => setOpen(false)}>
                        <IoBagCheck size={18} />
                        <span>My Orders</span>
                      </Link>
                      <div className="dropdown-divider"></div>
                      <div
                        className="dropdown-item logout-item"
                        onClick={() => {
                          dispatch(logout());
                          setOpen(false);
                          navigate("/");
                        }}
                      >
                        <IoIosLogOut size={18} />
                        <span>Logout</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <SignUp />
            <Login />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
