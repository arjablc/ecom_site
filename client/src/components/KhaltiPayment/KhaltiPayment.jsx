import React from "react";
import KhaltiCheckout from "khalti-checkout-web";
import { useNavigate } from "react-router-dom";
import khaltiConfig from "./KhaltiConfig";

const KhaltiPayment = ({ amount }) => {
  const navigate = useNavigate();

  const handlePay = () => {
    const checkout = new KhaltiCheckout(khaltiConfig);
    checkout.show({ amount: amount * 100 });
  };

  return (
    <button
      onClick={handlePay}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "none",
        margin: "auto",
      }}
    >
      <img
        src="../../../khalti.png"
        style={{ height: "150px", width: "150px", cursor: "pointer" }}
      />
    </button>
  );
};

export default KhaltiPayment;
