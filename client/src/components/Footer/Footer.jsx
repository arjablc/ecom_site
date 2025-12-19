import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import "./Footer.css"; // Import updated CSS file

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-divider"></div>
      <div className="container">
        <div className="footer-grid">
          {/* Brand & Tagline */}
          <div className="footer-brand">
            <h2>🍽️ Foodie Haven</h2>
            <p>Delicious meals, delivered fast & fresh.</p>
          </div>

          {/* Quick Links */}

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/menu">Menu</a>
              </li>
              <li>
                <a href="/about">Contact Us</a>
              </li>
              <li>
                <a href="/contact">Discount Zone</a>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="footer-subscribe">
            <h3>Subscribe</h3>
            <p>Get updates on special offers & new dishes.</p>
            <div className="subscribe-box">
              <input type="email" placeholder="Enter your email" />
              <button>Join</button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Social Media & Copyright */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Foodie Haven. All rights reserved.</p>
          <div className="footer-social">
            <a href="#">
              <FaFacebook />
            </a>
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaTwitter />
            </a>
            <a href="#">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
