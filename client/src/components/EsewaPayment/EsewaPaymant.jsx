// EsewaPayment.jsx
import React from "react";
import axios from "axios";

function EsewaPayment({ amount, productId }) {
  const handlePayment = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/payment/initiate-esewa-payment",
      {
        amount,
        productId,
      }
    );

    const paymentWindow = window.open("", "_self");
    paymentWindow.document.write(res.data);
    paymentWindow.document.close();
  };

  return (
    <button onClick={handlePayment} className="btn btn-success">
      Pay with eSewa
    </button>
  );
}

export default EsewaPayment;
