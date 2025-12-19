import express from "express";
import {
  addToCart,
  getTheCart,
  removeFromCart,
} from "../controllers/cartController.js";
import { authMiddleWare } from "../middleware/auth.js";
const cartRouter = express.Router();
cartRouter.route("/add", authMiddleWare).post(addToCart);
cartRouter.route("/remove", authMiddleWare).post(removeFromCart);
cartRouter.route("/get", authMiddleWare).post(getTheCart);
export default cartRouter;
