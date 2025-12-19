import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeSignUpModel, openLoginModel } from "../../store/milaciousEvents";
import {
  setSignUpData,
  singUpThunk,
  setSecreatKey,
  setUserType,
} from "../../store/authSlice";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import "./SingUp.css";
const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const openModel = useSelector((state) => state.events.isSignUpModelOpen);
  const signUp = useSelector((state) => state.authStore.signUpData);
  const url = useSelector((state) => state.authStore.url);
  const signUpData = useSelector((state) => state.authStore.signUpData);
  const userType = useSelector((state) => state.authStore.userType);
  const adminSecretKey = useSelector((state) => state.authStore.adminSecretKey);
  console.log(userType);
  
  const handleSignUp = async (e) => {
    e.preventDefault();
    
    if (!signUpData.name || !signUpData.email || !signUpData.password) {
      toast.error("Please fill in all fields");
      return;
    }
    
    try {
      setLoading(true);
      const response = await dispatch(singUpThunk({ signUpData, url, userType })).unwrap();
      
      if (response.data.success) {
        dispatch(closeSignUpModel(false));
        navigate("/");
      }
    } catch (error) {
      console.error("Signup error:", error);
      const errorMessage = error?.message || error || "Signup failed";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  
  if (!openModel) {
    return null;
  }

  return (
    <div className="formContainer">
      <form onSubmit={handleSignUp}>
        <h1>Sign Up</h1>
        <button
          onClick={() => {
            dispatch(closeSignUpModel(false));
            navigate("/"); // Call navigate directly
          }}
          className="buttonClose"
        >
          X
        </button>
        <div className="formControl">
          <label htmlFor="username">Your Name</label>
          <input
            type="text"
            name="name"
            id="username"
            onChange={(e) =>
              dispatch(
                setSignUpData({
                  name: e.target.name,
                  value: e.target.value,
                })
              )
            }
          />
        </div>
        <div className="formControl">
          <label htmlFor="password">Your Email</label>
          <input
            type="email"
            name="email"
            id="email"
            onChange={(e) =>
              dispatch(
                setSignUpData({
                  name: e.target.name,
                  value: e.target.value,
                })
              )
            }
          />
        </div>
        <div className="formControl">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            onChange={(e) =>
              dispatch(
                setSignUpData({
                  name: e.target.name,
                  value: e.target.value,
                })
              )
            }
          />
        </div>
        <div className="termsAndConditions">
          <input type="checkbox" name="checkbox" required />
          <p>By continuing , I agree to the terms of use & privacy Policy</p>
        </div>
        <div className="createAccount">
          <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </div>
        <div className="loginDirect">
          <p>Already have an account?</p>
          <p
            className="login"
            onClick={() => {
              dispatch(closeSignUpModel(false));
              dispatch(openLoginModel(true));
            }}
          >
            Login Here
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
