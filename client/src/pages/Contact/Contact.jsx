import React from "react";
import "./Contact.css"; // Import CSS file

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="container">
        <h2 className="contact-title">Contact Us</h2>

        <div className="contact-grid">
          {/* Contact Information */}
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p>
              <strong>📍 Address:</strong> Kapan Milan Chowk, Budhanilkantha
              44600, Nepal
            </p>
            <p>
              <strong>📞 Phone:</strong> +123 456 7890
            </p>
            <p>
              <strong>📧 Email:</strong> contact@foodiehaven.com
            </p>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <h3>Send a Message</h3>
            <form>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message" rows="5" required></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>

        {/* Google Map Embed */}
        <div className="contact-map">
          <h3>Find Us</h3>
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.5946711083366!2d85.35244527525468!3d27.72979842616964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1bdfff137e71%3A0xf75c202e68d1d2c5!2sKapan%20Milan%20Chowk%2C%20Budhanilkantha%2044600!5e0!3m2!1sen!2snp!4v1739013976060!5m2!1sen!2snp"
            width="100%"
            height="400"
            style={{
              border: "0",
              borderRadius: "6px",
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
            }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
