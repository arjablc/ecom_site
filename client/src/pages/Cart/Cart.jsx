import React, { useEffect, useState } from "react";
import "./Cart.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  applyPromoCode,
  calculateTotalPrice,
  setPromoCode,
  resetCart,
  removeItemFromCart,
} from "../../store/cartSlice";
import { openLoginModel } from "../../store/milaciousEvents";
import { ToastContainer, toast } from "react-toastify";
import { Link } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import KhaltiPayment from "../../components/KhaltiPayment/KhaltiPayment";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartFoodItems = useSelector((state) => state.cart.foodInCart);
  const totalPrice = useSelector((state) => state.cart.totalPrice);
  const token = useSelector((state) => state.authStore.token);
  const length = cartFoodItems.length;

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    contact: "",
    address: "",
    city: "",
    zip: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");

  useEffect(() => {
    dispatch(calculateTotalPrice());
  }, [cartFoodItems, dispatch]);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckout = () => {
    if (!token) {
      toast.error("Please login to proceed with checkout");
      dispatch(openLoginModel(true));
      navigate("/");
      return;
    }
    
    if (cartFoodItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }
    // Proceed with checkout logic
  };

  // Redirect to home if not logged in
  useEffect(() => {
    if (!token && cartFoodItems.length > 0) {
      toast.warning("Please login to view your cart");
      dispatch(openLoginModel(true));
      navigate("/");
    }
  }, [token, cartFoodItems.length, dispatch, navigate]);

  return (
    <div className="cart-container">
      {length === 0 ? (
        <div className="empty-cart-message">
          <h3>Your Cart is Empty</h3>
          <p>Looks like you haven't added any items yet.</p>
          <NavLink to="/menu" className="browse-menu-btn">
            Browse Menu
          </NavLink>
        </div>
      ) : (
        <div className="checkout-container">
          <ToastContainer />

          {/* Left Section: Details + Payment */}
          <div className="left-section">
            {/* Details */}
            <div className="details-address">
              <h3>Details</h3>
              <input
                name="fullName"
                placeholder="Full Name"
                onChange={handleInputChange}
                value={form.fullName}
              />
              <input
                name="email"
                placeholder="Email"
                onChange={handleInputChange}
                value={form.email}
              />
              <input
                name="contact"
                placeholder="Contact Number"
                onChange={handleInputChange}
                value={form.contact}
              />

              <h3>Address</h3>
              <input
                name="address"
                placeholder="Street Address"
                onChange={handleInputChange}
                value={form.address}
              />
              <input
                name="city"
                placeholder="City"
                onChange={handleInputChange}
                value={form.city}
              />
              <input
                name="zip"
                placeholder="Zip Code"
                onChange={handleInputChange}
                value={form.zip}
              />
            </div>

            {/* Payment Section */}
          </div>

          {/* Right Section: Order Summary */}
          <div className="order-summary">
            <h3 style={{ margin: "10px" }}>Order Summary:</h3>
            {cartFoodItems.map((item) => (
              <div key={item.idMeal} className="order-item">
                <img src={item.strMealThumb} alt={item.strMeal} />
                <div>
                  <p className="title">{item.strMeal}</p>
                  <p>Qty: {item.quantity}</p>
                  <p>Rs. {item.price}</p>
                </div>
              </div>
            ))}

            <table className="price-table">
              <tbody>
                <tr>
                  <td>Subtotal</td>
                  <td>Rs. {totalPrice}</td>
                </tr>
                <tr>
                  <td>Shipping</td>
                  <td>Rs. 100</td>
                </tr>
                <tr>
                  <td>15% VAT</td>
                  <td>Rs. {(totalPrice * 0.15).toFixed(2)}</td>
                </tr>
                <tr className="total-row">
                  <td>
                    <strong>Order Total</strong>
                  </td>
                  <td>
                    <strong>Rs. {(totalPrice * 1.15 + 100).toFixed(2)}</strong>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="payment-section">
              <h1 style={{ textAlign: "center", margin: "10px" }}>
                Mode of Payment
              </h1>
              {token ? (
                <Link
                  to={`/paymentgateway?amount=${totalPrice}&productId=${uuidv4()}`}
                >
                  <KhaltiPayment amount={totalPrice} />
                </Link>
              ) : (
                <button
                  onClick={() => {
                    toast.error("Please login to proceed with payment");
                    dispatch(openLoginModel(true));
                  }}
                  style={{
                    padding: "12px 24px",
                    background: "#5c2d91",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  Login to Pay
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
