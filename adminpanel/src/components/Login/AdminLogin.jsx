import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { adminLoginThunk } from "../../store/authSlice";
import "./Login.css";

const AdminLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const url = useSelector((state) => state.foodAdmin.url);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      const loginData = { email, password };
      const response = await dispatch(adminLoginThunk({ loginData, url })).unwrap();

      if (response.data.success) {
        toast.success("Login successful!");
        navigate("/admin/dashboard");
      }
    } catch (error) {
      console.error("Login error:", error);
      const errorMessage = error || "Login failed";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <a href="/" className="return-link">
        ← Go back to previous page
      </a>

      <form onSubmit={handleSubmit} className="admin-login-form">
        <h3>Welcome back</h3>
        <h2 className="brand">Foodie Heaven Admin</h2>
        <h3>Please enter your credentials</h3>

        <label>
          Email <span className="required">*</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </label>

        <label>
          Password <span className="required">*</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log in →"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
