import React from "react";
import "./Header.css";
import { NavLink } from "react-router";
const Header = () => {
  return (
    <div>
      <div className="header">
        <div className="headerContents">
          <h1>
            Order Your <br /> Favourite Food Here
          </h1>
          <p>
            Choose from a diverse menu featuring a delectable arrays of dishes
            created with the finest ingredients and culinary experstise. Our
            mission is to satisfy your craving and elevate your dining
            experience , one delicious meal at a time
          </p>
          <NavLink to="/menu">
            <button type="button">View Menu</button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Header;
