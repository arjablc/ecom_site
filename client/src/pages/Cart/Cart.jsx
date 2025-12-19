import React, { useEffect } from "react";
import "./Cart.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  calculateTotalPrice,
  removeItemFromCart,
  incrementQuantity,
  decrementQuantity,
  applyPromoCode,
  setPromoCode,
} from "../../store/cartSlice";
import { ToastContainer, toast } from "react-toastify";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartFoodItems = useSelector((state) => state.cart.foodInCart);
  const totalPrice = useSelector((state) => state.cart.totalPrice);
  const promoCode = useSelector((state) => state.cart.promoCode);
  const appliedPromoCode = useSelector((state) => state.cart.appliedPromoCode);

  useEffect(() => {
    dispatch(calculateTotalPrice());
  }, [cartFoodItems, dispatch]);

  const handleRemoveItem = (id) => {
    dispatch(removeItemFromCart(id));
    toast.success("Item removed from cart");
  };

  const handleIncrement = (id) => {
    dispatch(incrementQuantity(id));
  };

  const handleDecrement = (id) => {
    dispatch(decrementQuantity(id));
  };

  const handleProceedToCheckout = () => {
    if (cartFoodItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }
    navigate("/checkout");
  };

  const handleApplyPromo = () => {
    dispatch(applyPromoCode(promoCode));
  };

  return (
    <div className="cart-page">
      <ToastContainer />
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <p>{cartFoodItems.length} items</p>
      </div>

      {cartFoodItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added any items yet.</p>
          <NavLink to="/menu" className="browse-menu-btn">
            Browse Menu
          </NavLink>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items-section">
            {cartFoodItems.map((item) => (
              <div key={item.idMeal} className="cart-item-card">
                <img src={item.strMealThumb} alt={item.strMeal} />
                <div className="item-details">
                  <h3>{item.strMeal}</h3>
                  <p className="item-price">Rs. {item.price}</p>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => handleDecrement(item.idMeal)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrement(item.idMeal)}>+</button>
                </div>
                <div className="item-total">
                  <p>Rs. {item.price * item.quantity}</p>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => handleRemoveItem(item.idMeal)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            
            <div className="promo-section">
              <input
                type="text"
                placeholder="Enter promo code"
                value={promoCode || ""}
                onChange={(e) => dispatch(setPromoCode(e.target.value))}
              />
              <button onClick={handleApplyPromo}>Apply</button>
            </div>
            {appliedPromoCode && (
              <p className="promo-applied">Promo code "{appliedPromoCode}" applied!</p>
            )}

            <div className="summary-row">
              <span>Subtotal</span>
              <span>Rs. {totalPrice}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Rs. 100</span>
            </div>
            <div className="summary-row">
              <span>VAT (15%)</span>
              <span>Rs. {(totalPrice * 0.15).toFixed(2)}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Total</span>
              <span>Rs. {(totalPrice * 1.15 + 100).toFixed(2)}</span>
            </div>

            <button className="checkout-btn" onClick={handleProceedToCheckout}>
              Proceed to Checkout
            </button>
            <NavLink to="/menu" className="continue-shopping">
              Continue Shopping
            </NavLink>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
