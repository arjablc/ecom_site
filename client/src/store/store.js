import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import eventReducer from "./milaciousEvents";
import menuReducer from "./MenuItemSlice";
import cartReducer from "./cartSlice";
import foodReducer from "./foodSlice.js";
import orderReducer from "./orderSlice.js";
const store = configureStore({
  reducer: {
    authStore: authReducer,
    events: eventReducer,
    menu: menuReducer,
    cart: cartReducer,
    foodAdmin: foodReducer,
    order: orderReducer,
  },
});
export default store;
