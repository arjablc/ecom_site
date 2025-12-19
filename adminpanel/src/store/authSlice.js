import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

export const adminLoginThunk = createAsyncThunk(
  "auth/adminLogin",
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
  name: "adminAuth",
  initialState: {
    user: null,
    token: localStorage.getItem("adminToken") || "",
    isAuthenticated: !!localStorage.getItem("adminToken"),
    loading: false,
  },
  reducers: {
    setAdminUser: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      localStorage.setItem("adminToken", action.payload.token);
      localStorage.setItem("adminUser", JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminUser");
      state.token = "";
      state.user = null;
      state.isAuthenticated = false;
    },
    loadAdminFromStorage: (state) => {
      const storedUser = localStorage.getItem("adminUser");
      const storedToken = localStorage.getItem("adminToken");
      if (storedUser && storedToken) {
        state.user = JSON.parse(storedUser);
        state.token = storedToken;
        state.isAuthenticated = true;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(adminLoginThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(adminLoginThunk.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data.token) {
          state.token = action.payload.data.token;
          state.user = action.payload.data.user;
          state.isAuthenticated = true;
          localStorage.setItem("adminToken", action.payload.data.token);
          localStorage.setItem(
            "adminUser",
            JSON.stringify(action.payload.data.user)
          );
          toast.success("Login Successful!");
        }
      })
      .addCase(adminLoginThunk.rejected, (state, action) => {
        state.loading = false;
        console.error("Login failed:", action.payload);
      });
  },
});

export const { setAdminUser, logout, loadAdminFromStorage } = authSlice.actions;
export default authSlice.reducer;
