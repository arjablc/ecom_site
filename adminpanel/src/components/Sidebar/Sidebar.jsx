import React, { useState } from "react";
import "./Sidebar.css";
import { FaListOl } from "react-icons/fa";
import { IoAddCircleOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoCloseSharp } from "react-icons/io5";
import { FaBoxOpen } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { MdDashboardCustomize } from "react-icons/md";
import { AiOutlineTransaction } from "react-icons/ai";
const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const openAndClose = () => {
    setOpen((prev) => !prev);
  };
  return (
    <div
      className="sliderContainer"
      style={{
        transform: open ? "translate(-150px)" : "translate(0px)",
        borderRight: open ? "" : "2px solid black",
      }}
    >
      <div className="openCloseIcons">
        {open ? (
          <GiHamburgerMenu size={25} onClick={() => openAndClose()} />
        ) : (
          <IoCloseSharp size={25} onClick={() => openAndClose()} />
        )}
      </div>
      <div className="sliderContents">
        <div className="sliderContent">
          <NavLink
            to="/admin/dashboard"
            style={{
              listStyle: "none",
              color: "black",
              textDecoration: "none",
            }}
          >
            {" "}
            <MdDashboardCustomize size={30} />
            <p>Dashboard</p>
          </NavLink>
        </div>
        <div className="sliderContent">
          <NavLink
            to="/admin/add"
            style={{
              listStyle: "none",
              color: "black",
              textDecoration: "none",
            }}
          >
            {" "}
            <IoAddCircleOutline size={30} />
            <p>Add Items</p>
          </NavLink>
        </div>
        <div className="sliderContent">
          <NavLink
            to="/admin/list"
            style={{
              listStyle: "none",
              color: "black",
              textDecoration: "none",
            }}
          >
            {" "}
            <FaListOl size={30} />
            <p>List Items</p>
          </NavLink>
        </div>
        <div className="sliderContent">
          <NavLink
            to="/admin/orders"
            style={{
              listStyle: "none",
              color: "black",
              textDecoration: "none",
            }}
          >
            <FaBoxOpen size={30} />
            <p> Orders</p>
          </NavLink>
        </div>
        <div className="sliderContent">
          <NavLink
            to="/admin/transactions"
            style={{
              listStyle: "none",
              color: "black",
              textDecoration: "none",
            }}
          >
            <AiOutlineTransaction size={30} />
            <p> Transactions</p>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
