import { createSlice } from "@reduxjs/toolkit";

export const orderSlice = createSlice({
  name: "order",
  initialState: {
    currentOrder: null,
    orderHistory: [],
  },
  reducers: {
    createOrder: (state, action) => {
      const order = {
        orderId: Math.floor(Math.random() * 100000000),
        items: action.payload.items,
        customerInfo: action.payload.customerInfo,
        paymentMethod: action.payload.paymentMethod,
        subtotal: action.payload.subtotal,
        shipping: 100,
        tax: action.payload.subtotal * 0.15,
        total: action.payload.subtotal * 1.15 + 100,
        status: "Order placed",
        orderDate: new Date().toISOString(),
      };
      state.currentOrder = order;
      state.orderHistory.push(order);
    },
    updateOrderStatus: (state, action) => {
      if (state.currentOrder) {
        state.currentOrder.status = action.payload;
      }
    },
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },
});

export const { createOrder, updateOrderStatus, clearCurrentOrder } =
  orderSlice.actions;

export default orderSlice.reducer;
