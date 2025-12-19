import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

// Thunks (Sign Up, Login)
export const singUpThunk = createAsyncThunk(
  "auth/singUpThunk",
  async ({ signUpData, url, userType }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${url}/api/user/register`, {
        signUpData,
        userType,
      });
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Signup failed. Please try again."
      );
    }
  }
);

export const loginThunk = createAsyncThunk(
  "auth/loginThunk",
  async ({ loginData, url }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${url}/api/user/login`, loginData);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Login failed. Please try again."
      );
    }
  }
);

const authSlice = createSlice({
  name: "authStore",
  initialState: {
    signUpData: {
      name: "",
      email: "",
      password: "",
    },
    loginData: {
      email: "",
      password: "",
    },
    user: null,
    token: localStorage.getItem("token") || "",
    url: "http://localhost:5000",
    userType: "",
    adminSecretKey: "",
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      state.token = "";
      state.user = null;
    },
    setSignUpData: (state, action) => {
      const { name, value } = action.payload;
      state.signUpData = { ...state.signUpData, [name]: value };
    },
    setTheLoginDetails: (state, action) => {
      const { name, value } = action.payload;
      state.loginData = { ...state.loginData, [name]: value };
    },
    loadUserFromStorage: (state) => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        state.user = JSON.parse(storedUser);
      }
    },
    setUserType: (state, action) => {
      state.userType = action.payload;
    },
    setSecreatKey: (state, action) => {
      state.adminSecretKey = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(singUpThunk.fulfilled, (state, action) => {
        if (action.payload.data.token) {
          state.token = action.payload.data.token;
          state.user = action.payload.data.user; // Set user info from server
          localStorage.setItem("token", action.payload.data.token);
          localStorage.setItem(
            "user",
            JSON.stringify(action.payload.data.user)
          );
          toast.success("Signup Successful!");
        }
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        if (action.payload.data.token) {
          state.token = action.payload.data.token;
          state.user = action.payload.data.user; // Set user info from server
          localStorage.setItem("token", action.payload.data.token);
          localStorage.setItem(
            "user",
            JSON.stringify(action.payload.data.user)
          );
          toast.success("Login Successful!");
        }
      })
      .addCase(loginThunk.rejected, (state, action) => {
        // Error is handled in the component
        console.error("Login failed:", action.payload);
      })
      .addCase(singUpThunk.rejected, (state, action) => {
        // Error is handled in the component
        console.error("Signup failed:", action.payload);
      });
  },
});

export const {
  setUser,
  logout,
  setSignUpData,
  setTheLoginDetails,
  loadUserFromStorage,
  setUserType,
  setSecreatKey,
} = authSlice.actions;
export default authSlice.reducer;
