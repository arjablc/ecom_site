import { createRoot } from "react-dom/client";
import React from "react";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store/store.js";
import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google"; // Import GoogleOAuthProvider

// Your Google OAuth client ID from Google Cloud Console
const clientId = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";

createRoot(document.getElementById("root")).render(
  <Router>
    <Provider store={store}>
      {/* Wrap the component tree with GoogleOAuthProvider */}
      <GoogleOAuthProvider clientId={clientId}>
        <Navbar />
        <App />
        <Footer />
      </GoogleOAuthProvider>
    </Provider>
  </Router>
);
