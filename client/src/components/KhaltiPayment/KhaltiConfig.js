// const khaltiConfig = {
//   publicKey: "5976f948da83433da4d351019ab9a286", // Replace with your own

//   productIdentity: "1234567890",
//   productName: "Food Order",
//   productUrl: "http://localhost:3000",

//   eventHandler: {
//     onSuccess(payload) {
//       console.log("Payment successful", payload);
//       // 👉 You can send this payload to backend to verify
//     },
//     onError(error) {
//       console.log("Payment error", error);
//     },
//     onClose() {
//       console.log("Khalti widget closed");
//     },
//   },

//   paymentPreference: [
//     "KHALTI",
//     "EBANKING",
//     "MOBILE_BANKING",
//     "CONNECT_IPS",
//     "SCT",
//   ],
// };

// export default khaltiConfig;
const khaltiConfig = {
  publicKey: "5976f948da83433da4d351019ab9a286", // ✅ Your LIVE public key
  productIdentity: "1234567890",
  productName: "Food Order",
  productUrl: "https://yourdomain.com/product/123",
  eventHandler: {
    onSuccess(payload) {
      console.log("Payment successful:", payload);

      fetch("https://your-api.com/khalti/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: payload.token,
          amount: payload.amount,
        }),
      })
        .then((res) => res.json())
        .then((data) => console.log("Verified:", data))
        .catch((err) => console.error("Verification error:", err));
    },
    onError(error) {
      console.log("Khalti payment error:", error);
    },
    onClose() {
      console.log("Widget closed");
    },
  },
  paymentPreference: ["KHALTI"],
};
export default khaltiConfig;
