import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../../firebase";
import {
  setUser,
  loadUserFromStorage,
  setTheLoginDetails,
} from "../../store/authSlice";
import {
  closeLoginModel,
  closeSignUpModel,
  openSignUpModel,
} from "../../store/milaciousEvents";
import { loginThunk } from "../../store/authSlice";
import "./Login.css";

// Icons for social login buttons
const GoogleIcon = () => (
  <img
    src="https://img.icons8.com/color/48/google-logo.png"
    alt="Google"
    style={{ width: "20px", height: "20px", marginRight: "8px" }}
  />
);

const AppleIcon = () => (
  <img
    src="https://img.icons8.com/ios-filled/50/mac-os.png"
    alt="Apple"
    style={{ width: "20px", height: "20px", marginRight: "8px" }}
  />
);

const FacebookIcon = () => (
  <img
    src="https://img.icons8.com/ios-filled/50/facebook-new.png"
    alt="Facebook"
    style={{ width: "20px", height: "20px", marginRight: "8px" }}
  />
);

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const modelOpen = useSelector((state) => state.events.isLoginModelOpen);
  const url = useSelector((state) => state.authStore.url);
  const loginData = useSelector((state) => state.authStore.loginData);
  console.log(loginData);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  // Handle Google login
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      setLoading(true);
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const token = await user.getIdToken();

      dispatch(
        setUser({
          user: {
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            uid: user.uid,
          },
          token: token,
        })
      );

      dispatch(closeLoginModel());
      navigate("/");
      toast.success("Logged in with Google successfully!");
    } catch (error) {
      console.error("Google login error:", error);
      toast.error(error.message || "Google login failed");
    } finally {
      setLoading(false);
    }
  };

  // Handle email/password login with local server
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    console.log("Login button clicked!");
    console.log("Login data:", loginData);
    console.log("URL:", url);
    
    if (!loginData.email || !loginData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      console.log("Dispatching login thunk...");
      const response = await dispatch(loginThunk({ loginData, url })).unwrap();
      console.log("Login response:", response);

      if (response.data.success) {
        console.log("Login successful, closing modal and navigating...");
        dispatch(closeLoginModel());
        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error);
      const errorMessage = error?.message || error || "Login failed";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (!modelOpen) return null;

  return (
    <div className="form-container">
      <div
        className="form-backdrop"
        onClick={() => dispatch(closeLoginModel())}
      />

      <div className="form-card">
        <button
          className="close-button"
          onClick={() => dispatch(closeLoginModel())}
        >
          X
        </button>

        <h2 className="form-title">Login</h2>
        <p className="form-subtitle">
          Hi, welcome back! Please login to your account.
        </p>

        <div className="social-buttons">
          <button
            type="button"
            className="social-button google"
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <button type="button" className="social-button apple" disabled>
            <AppleIcon />
            Continue with Apple
          </button>

          <button type="button" className="social-button facebook" disabled>
            <FacebookIcon />
            Continue with Facebook
          </button>
        </div>

        <div className="divider">
          <span className="divider-text">or continue with email</span>
        </div>

        <form onSubmit={handleEmailLogin}>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="Enter your email"
              onChange={(e) =>
                dispatch(
                  setTheLoginDetails({
                    name: e.target.name,
                    value: e.target.value,
                  })
                )
              }
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password *
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="Enter your password"
              onChange={(e) =>
                dispatch(
                  setTheLoginDetails({
                    name: e.target.name,
                    value: e.target.value,
                  })
                )
              }
              required
              disabled={loading}
            />
          </div>

          <div className="form-options">
            <button
              type="button"
              className="forgot-password"
              onClick={() => toast.info("Password reset feature coming soon")}
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="submit-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
