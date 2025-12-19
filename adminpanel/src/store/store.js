import { configureStore } from "@reduxjs/toolkit";
import foodReducer from "./foodSlice.js";
import authReducer from "./authSlice.js";

const store = configureStore({
  reducer: {
    foodAdmin: foodReducer,
    adminAuth: authReducer,
  },
});
export default store;
