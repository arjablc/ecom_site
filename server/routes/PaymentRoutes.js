import express from "express";
const router = express.Router();

router.post("/initiate-esewa-payment", (req, res) => {
  const { amount, productId } = req.body;

  const formHTML = `
    <html>
      <body onload="document.forms[0].submit();">
        <form action="https://uat.esewa.com.np/epay/main" method="POST">
          <input name="tAmt" value="${amount}" type="hidden">
          <input name="amt" value="${amount}" type="hidden">
          <input name="txAmt" value="0" type="hidden">
          <input name="psc" value="0" type="hidden">
          <input name="pdc" value="0" type="hidden">
          <input name="pid" value="${productId}" type="hidden">
          <input name="scd" value="EPAYTEST" type="hidden">
          <input name="su" value="http://localhost:5173/payment-success" type="hidden">
          <input name="fu" value="http://localhost:5173/payment-failure" type="hidden">
        </form>
      </body>
    </html>
  `;

  res.send(formHTML);
});

export default router;
