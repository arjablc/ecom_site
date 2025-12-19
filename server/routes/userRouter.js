import express from "express";
import { userRegister, userLogin } from "../controllers/UserController.js";
const userRouter = express.Router();
userRouter.route("/register").post(userRegister);
userRouter.route("/login").post(userLogin);
export default userRouter;
