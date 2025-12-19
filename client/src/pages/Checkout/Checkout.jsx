import React, { useEffect, useState } from "react";
import "./Checkout.css";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { calculateTotalPrice, resetCart } from "../../store/cartSlice";
import { createOrder } from "../../store/orderSlice";
import { openLoginModel } from "../../store/milaciousEvents";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import KhaltiCheckout from "khalti-checkout-web";
import khaltiConfig from "../../components/KhaltiPayment/KhaltiConfig";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartFoodItems = useSelector((state) => state.cart.foodInCart);
  const totalPrice = useSelector((state) => state.cart.totalPrice);
  const token = useSelector((state) => state.authStore.token);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    contact: "",
    address: "",
    city: "",
    zip: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [isProcessingOrder, setIsProcessingOrder] = useState(false);

  useEffect(() => {
    dispatch(calculateTotalPrice());
  }, [cartFoodItems, dispatch]);

  useEffect(() => {
    // Don't redirect if we're processing an order
    if (isProcessingOrder) return;

    if (!token) {
      toast.error("Please login to proceed with checkout");
      dispatch(openLoginModel(true));
      navigate("/");
      return;
    }

    if (cartFoodItems.length === 0) {
      toast.warning("Your cart is empty!");
      navigate("/cart");
    }
  }, [token, cartFoodItems.length, dispatch, navigate, isProcessingOrder]);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (!form.fullName || !form.email || !form.contact || !form.address || !form.city) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsProcessingOrder(true);

    if (paymentMethod === "khalti") {
      // Create custom Khalti config with success handler
      const customKhaltiConfig = {
        ...khaltiConfig,
        eventHandler: {
          onSuccess(payload) {
            console.log("Payment successful:", payload);
            
            // Create order after successful payment
            dispatch(
              createOrder({
                items: cartFoodItems,
                customerInfo: form,
                paymentMethod: "khalti",
                subtotal: totalPrice,
              })
            );

            toast.success("Payment successful! Order placed.");
            dispatch(resetCart());
            navigate("/ordertracker");
          },
          onError(error) {
            console.log("Khalti payment error:", error);
            toast.error("Payment failed. Please try again.");
            setIsProcessingOrder(false);
          },
          onClose() {
            console.log("Khalti widget closed");
            setIsProcessingOrder(false);
          },
        },
      };

      const checkout = new KhaltiCheckout(customKhaltiConfig);
      checkout.show({ amount: finalTotal * 100 }); // Khalti expects amount in paisa
      return;
    }

    // Create order for other payment methods
    dispatch(
      createOrder({
        items: cartFoodItems,
        customerInfo: form,
        paymentMethod: paymentMethod,
        subtotal: totalPrice,
      })
    );

    // Show success message and navigate to order tracker
    toast.success(`Order placed successfully with ${paymentMethod.toUpperCase()}!`);
    setTimeout(() => {
      dispatch(resetCart());
      navigate("/ordertracker");
    }, 1000);
  };

  const finalTotal = (totalPrice * 1.15 + 100).toFixed(2);

  return (
    <div className="checkout-page">
      <ToastContainer />
      <div className="checkout-container">
        <div className="checkout-left">
          <div className="checkout-section">
            <h2>Delivery Information</h2>
            <div className="form-grid">
              <input
                name="fullName"
                placeholder="Full Name *"
                onChange={handleInputChange}
                value={form.fullName}
                required
              />
              <input
                name="email"
                type="email"
                placeholder="Email *"
                onChange={handleInputChange}
                value={form.email}
                required
              />
              <input
                name="contact"
                placeholder="Contact Number *"
                onChange={handleInputChange}
                value={form.contact}
                required
              />
              <input
                name="address"
                placeholder="Street Address *"
                onChange={handleInputChange}
                value={form.address}
                required
              />
              <input
                name="city"
                placeholder="City *"
                onChange={handleInputChange}
                value={form.city}
                required
              />
              <input
                name="zip"
                placeholder="Zip Code"
                onChange={handleInputChange}
                value={form.zip}
              />
            </div>
          </div>

          <div className="checkout-section">
            <h2>Payment Method</h2>
            <div className="payment-methods">
              <label className={`payment-option ${paymentMethod === "cod" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-content">
                  <div className="payment-icon">💵</div>
                  <h4>Cash on Delivery</h4>
                </div>
              </label>

              <label className={`payment-option ${paymentMethod === "card" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-content">
                  <div className="payment-icon">💳</div>
                  <h4>Credit/Debit Card</h4>
                </div>
              </label>

              <label className={`payment-option ${paymentMethod === "khalti" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="khalti"
                  checked={paymentMethod === "khalti"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-content">
                  <div className="payment-icon">
                    <img src="/khalti.png" alt="Khalti" style={{ width: "50px", height: "50px", objectFit: "contain" }} />
                  </div>
                  <h4>Khalti</h4>
                </div>
              </label>

              <label className={`payment-option ${paymentMethod === "bank" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="bank"
                  checked={paymentMethod === "bank"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-content">
                  <div className="payment-icon">🏦</div>
                  <h4>Bank Transfer</h4>
                </div>
              </label>

              <label className={`payment-option ${paymentMethod === "esewa" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="esewa"
                  checked={paymentMethod === "esewa"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-content">
                  <div className="payment-icon">📱</div>
                  <h4>eSewa</h4>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div className="checkout-right">
          <div className="order-summary-box">
            <h2>Order Summary</h2>
            <div className="summary-items">
              {cartFoodItems.map((item) => (
                <div key={item.idMeal} className="summary-item">
                  <img src={item.strMealThumb} alt={item.strMeal} />
                  <div className="summary-item-details">
                    <p className="item-name">{item.strMeal}</p>
                    <p className="item-qty">Qty: {item.quantity}</p>
                  </div>
                  <p className="item-price">Rs. {item.price * item.quantity}</p>
                </div>
              ))}
            </div>

            <div className="summary-calculations">
              <div className="calc-row">
                <span>Subtotal</span>
                <span>Rs. {totalPrice}</span>
              </div>
              <div className="calc-row">
                <span>Shipping</span>
                <span>Rs. 100</span>
              </div>
              <div className="calc-row">
                <span>VAT (15%)</span>
                <span>Rs. {(totalPrice * 0.15).toFixed(2)}</span>
              </div>
              <div className="calc-divider"></div>
              <div className="calc-row total">
                <span>Total</span>
                <span>Rs. {finalTotal}</span>
              </div>
            </div>

            <button className="place-order-btn" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
