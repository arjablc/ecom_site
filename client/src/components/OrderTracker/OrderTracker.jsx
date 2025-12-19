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
import { io } from "socket.io-client";
import { useSelector } from "react-redux";
import "./OrderTracker.css";

const socket = io("http://localhost:5000");

const statusStages = [
  "Order placed",
  "Pending",
  "Processing",
  "Fulfilling",
  "Shipped",
  "Delivered",
];

const OrderTracker = () => {
  const cartItems = useSelector((state) => state.cart.foodInCart);
  console.log(cartItems);
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    socket.on("statusUpdate", (newStatus) => {
      setStatus(newStatus);
    });

    return () => {
      socket.off("statusUpdate");
    };
  }, []);

  const getStatusIndex = () => statusStages.indexOf(status);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = 100;
  const tax = +(subtotal * 0.13).toFixed(2);
  const total = subtotal + shipping + tax;

  return (
    <div className="order-container">
      <h2 className="order-id">
        Order #{String(Math.floor(Math.random() * 100000)).padStart(8, "0")}
      </h2>
      <p className="order-date">Order placed 24 Jul, 2024</p>

      <div className="order-item-box">
        {cartItems.map((item, index) => (
          <div className="product-info" key={index}>
            <img
              src={item.strMealThumb}
              alt={item.strMeal}
              className="product-image"
            />
            <div>
              <h4>{item.strMeal}</h4>
              <span className="tag">Paperback</span>
              <p>Qty: {item.quantity}</p>
              <p>Unit Price: Rs. {item.price}</p>
              <p>Total: Rs. {item.price * item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="progress-tracker">
        {statusStages.map((stage, index) => (
          <div
            key={index}
            className={`step ${
              index === getStatusIndex()
                ? "current"
                : index < getStatusIndex()
                ? "completed"
                : ""
            }`}
          >
            <div className="dot" />
            <span>{stage}</span>
          </div>
        ))}
      </div>

      <div className="details-grid">
        <div className="shipping">
          <h4>Shipping address</h4>
          <p>User</p>
          <p>ABC Stree</p>
          <p>Kathmandu, Bagmati 44600</p>
          <p>Nepal</p>
        </div>

        <div className="payment">
          <h4>Payment information</h4>
          <p>
            Khalti <span className="paid">Paid</span>
          </p>
        </div>

        <div className="summary">
          <h4>Order summary</h4>
          <p>Subtotal: Rs. {subtotal}</p>
          <p>Shipping: Rs. {shipping}</p>
          <p>Tax (13%): Rs. {tax}</p>
          <p>
            <strong>Order total: Rs. {total.toFixed(2)}</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderTracker;
