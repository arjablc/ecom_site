// import React, { useEffect, useState } from "react";
// import { io } from "socket.io-client";
// import { useSelector } from "react-redux";
// import "./OrderTracker.css";

// const socket = io("http://localhost:5000");

// const statusStages = ["Pending", "Processing", "Shipped", "Delivered"];

// const OrderTracker = () => {
//   const cartFoodItems = useSelector((state) => state.cart.foodInCart);
//   const [status, setStatus] = useState("Pending");

//   useEffect(() => {
//     socket.on("statusUpdate", (newStatus) => {
//       setStatus(newStatus);
//     });

//     return () => {
//       socket.off("statusUpdate");
//     };
//   }, []);

//   const getStatusIndex = () => statusStages.indexOf(status);

//   return (
//     <div className="order-container">
//       {/* Left Section - Product Info */}
//       <div className="left-panel">
//         <h2>Order #{Math.floor(Math.random() * 100000)}</h2>
//         {cartFoodItems.map((item, index) => (
//           <div className="product-info" key={index}>
//             <img src={item.strMealThumb} alt={item.strMeal} />
//             <div>
//               <h4>{item.strMeal}</h4>
//               <p>Qty: {item.quantity}</p>
//               <p>Unit Price: Rs. {item.price}</p>
//               <p>Total: Rs. {item.price * item.quantity}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Middle Section - Progress */}
//       <div className="middle-panel">
//         <h3>Order Status</h3>
//         <ul className="status-tracker">
//           {statusStages.map((stage, index) => (
//             <li
//               key={index}
//               className={`status-step ${
//                 index === getStatusIndex()
//                   ? "current"
//                   : index < getStatusIndex()
//                   ? "completed"
//                   : ""
//               }`}
//             >
//               <div className="dot" />
//               <span>{stage}</span>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Right Section - Payment/Shipping */}
//       <div className="right-panel">
//         <h4>Delivery Details</h4>
//         <p>Delivery Address:</p>
//         <p>Kathmandu, Nepal</p>

//         <h4 style={{ marginTop: "1rem" }}>Payment Method</h4>
//         <p>Khalti</p>

//         <h4 style={{ marginTop: "1rem" }}>Summary</h4>
//         <p>
//           Subtotal: Rs.{" "}
//           {cartFoodItems.reduce(
//             (sum, item) => sum + item.price * item.quantity,
//             0
//           )}
//         </p>
//         <p>Shipping: Free</p>
//         <p>
//           <strong>
//             Total: Rs.{" "}
//             {cartFoodItems.reduce(
//               (sum, item) => sum + item.price * item.quantity,
//               0
//             )}
//           </strong>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default OrderTracker;
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, NavLink } from "react-router-dom";
import "./OrderTracker.css";

const statusStages = [
  "Order placed",
  "Confirmed",
  "Preparing",
  "Out for delivery",
  "Delivered",
];

const OrderTracker = () => {
  const navigate = useNavigate();
  const currentOrder = useSelector((state) => state.order.currentOrder);
  const [status, setStatus] = useState("Order placed");

  useEffect(() => {
    if (!currentOrder) {
      navigate("/");
      return;
    }
    setStatus(currentOrder.status);
  }, [currentOrder, navigate]);

  useEffect(() => {
    if (!currentOrder) return;
    
    const interval = setInterval(() => {
      setStatus((prevStatus) => {
        const currentIndex = statusStages.indexOf(prevStatus);
        if (currentIndex < statusStages.length - 1) {
          return statusStages[currentIndex + 1];
        }
        return prevStatus;
      });
    }, 10000);

    return () => clearInterval(interval);
  }, [currentOrder]);

  if (!currentOrder) {
    return null;
  }

  const getStatusIndex = () => statusStages.indexOf(status);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="tracker-page">
      <div className="tracker-container">
        <div className="tracker-header">
          <div>
            <h1>Order #{String(currentOrder.orderId).padStart(8, "0")}</h1>
            <p className="order-date">{formatDate(currentOrder.orderDate)}</p>
          </div>
          <NavLink to="/menu" className="continue-shopping-btn">
            Continue Shopping
          </NavLink>
        </div>

        <div className="tracker-content">
          <div className="tracker-main">
            <div className="status-section">
              <h2>Order Status</h2>
              <div className="progress-bar">
                {statusStages.map((stage, index) => (
                  <div
                    key={index}
                    className={`progress-step ${
                      index === getStatusIndex()
                        ? "active"
                        : index < getStatusIndex()
                        ? "completed"
                        : ""
                    }`}
                  >
                    <div className="step-indicator">
                      {index < getStatusIndex() ? "✓" : index + 1}
                    </div>
                    <span className="step-label">{stage}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="items-section">
              <h2>Order Items</h2>
              {currentOrder.items.map((item, index) => (
                <div key={index} className="tracker-item">
                  <img src={item.strMealThumb} alt={item.strMeal} />
                  <div className="item-info">
                    <h3>{item.strMeal}</h3>
                    <p>Qty: {item.quantity} × Rs. {item.price}</p>
                  </div>
                  <div className="item-total">Rs. {item.price * item.quantity}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="tracker-sidebar">
            <div className="info-card">
              <h3>Delivery Address</h3>
              <p>{currentOrder.customerInfo.fullName}</p>
              <p>{currentOrder.customerInfo.address}</p>
              <p>{currentOrder.customerInfo.city}{currentOrder.customerInfo.zip ? `, ${currentOrder.customerInfo.zip}` : ""}</p>
              <p>{currentOrder.customerInfo.contact}</p>
            </div>

            <div className="info-card">
              <h3>Payment</h3>
              <div className="payment-info">
                <span>Khalti</span>
                <span className={`payment-badge ${currentOrder.paymentMethod === "cod" ? "cod" : "paid"}`}>
                  {currentOrder.paymentMethod === "cod" ? "COD" : "Paid"}
                </span>
              </div>
            </div>

            <div className="info-card summary-card">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>Rs. {currentOrder.subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Rs. {currentOrder.shipping}</span>
              </div>
              <div className="summary-row">
                <span>Tax (15%)</span>
                <span>Rs. {currentOrder.tax.toFixed(2)}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>Total</span>
                <span>Rs. {currentOrder.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracker;
