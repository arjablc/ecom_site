import { createSlice } from "@reduxjs/toolkit";
export const milaciousEvents = createSlice({
  name: "events",
  initialState: {
    activeNavOptions: "Home",
    isSignUpModelOpen: false,
    isLoginModelOpen: false,
    singupOrLogin: "Sing up",
  },
  reducers: {
    setTheActiveNavOptions: (state, action) => {
      state.activeNavOptions = action.payload;
    },
    openSignUpModel: (state, action) => {
      state.isSignUpModelOpen = action.payload;
    },
    closeSignUpModel: (state, action) => {
      state.isSignUpModelOpen = action.payload;
    },
    openLoginModel: (state, action) => {
      state.isLoginModelOpen = action.payload;
    },
    closeLoginModel: (state, action) => {
      console.log(action.payload);
      state.isLoginModelOpen = action.payload;
    },
    setSingUpOrLogin: (state, action) => {},
  },
});
export const {
  setTheActiveNavOptions,
  openSignUpModel,
  setSingUpOrLogin,
  closeSignUpModel,
  openLoginModel,
  closeLoginModel,
} = milaciousEvents.actions;
export default milaciousEvents.reducer;
