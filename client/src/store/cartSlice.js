import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

export const cartSlice = createSlice({
  name: "cart",
  initialState: {
    foodInCart: [],
    promoCode: null,
    promoCodes: ["SAMEERFLAT200", "SAMEERFLAT100"],
    totalPrice: 0,
    appliedPromoCode: null,
  },
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.foodInCart.find(
        (item) => item.idMeal === action.payload.idMeal
      );
      if (!existingItem) {
        // Use existing price if available (from local server), otherwise generate random
        const price = action.payload.price || Math.floor(Math.random() * 500);
        state.foodInCart.push({
          ...action.payload,
          quantity: 1,
          price: price,
        });
      } else {
        existingItem.quantity += 1;
      }
      state.appliedPromoCode = null;
    },
    incrementQuantity: (state, action) => {
      const item = state.foodInCart.find(
        (item) => item.idMeal === action.payload
      );
      if (item) {
        item.quantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const index = state.foodInCart.findIndex(
        (item) => item.idMeal === action.payload
      );
      if (index !== -1) {
        if (state.foodInCart[index].quantity > 1) {
          state.foodInCart[index].quantity -= 1;
        } else {
          state.foodInCart.splice(index, 1); // Remove item when quantity reaches 0
        }
      }
    },
    setPromoCode: (state, action) => {
      state.promoCode = action.payload;
    },
    applyPromoCode: (state, action) => {
      console.log(action.payload);
      if (state.foodInCart.length === 0) {
        toast.error("Promocode can't be applied as your cart is empty!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
        return;
      }

      if (state.appliedPromoCode) {
        toast.error(
          `Promo code ${state.appliedPromoCode} has already been applied!`,
          {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          }
        );
        return;
      }

      const promoCodeValidOrNot = state.promoCodes.includes(action.payload);

      if (promoCodeValidOrNot) {
        switch (action.payload) {
          case null:
            toast.error("Enter a promocode in the input field", {
              position: "top-right",
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
            break;
          case "SAMEERFLAT200":
            state.totalPrice = state.totalPrice - (20 / 100) * state.totalPrice;
            state.appliedPromoCode = "SAMEERFLAT200"; // Mark as applied
            toast.success("SAMEERFLAT200 promo code applied!", {
              position: "top-right",
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
            state.promoCode = "";
            break;

          case "SAMEERFLAT100":
            state.totalPrice = state.totalPrice - (10 / 100) * state.totalPrice;
            state.appliedPromoCode = "SAMEERFLAT100"; // Mark as applied
            toast.success("SAMEERFLAT100 promo code applied!", {
              position: "top-right",
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
            state.promoCode = "";

            break;

          default:
            break;
        }
        state.promoCode = "";
      } else {
        toast.error("Invalid Promo Code!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
        state.promoCode = "";
      }
    },
    calculateTotalPrice: (state) => {
      state.totalPrice = state.foodInCart.reduce((acc, item) => {
        return acc + item.quantity * item.price;
      }, 0);
    },
    resetCart: (state) => {
      state.foodInCart = [];
      state.totalPrice = 0;
      state.appliedPromoCode = null; // Reset applied promo code when cart is cleared
    },
    removeItemFromCart: (state, action) => {
      const getTheIndex = state.foodInCart.findIndex(
        (item) => item.idMeal === action.payload
      );
      state.foodInCart.splice(getTheIndex, 1);
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  applyPromoCode,
  setPromoCode,
  calculateTotalPrice,
  resetCart,
  removeItemFromCart,
} = cartSlice.actions;

export default cartSlice.reducer;
