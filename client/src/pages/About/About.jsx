import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <header className="about-header">
        <h1>About Foodie Heaven</h1>
        <p>Your taste buds' new best friend.</p>
      </header>

      <section className="about-content">
        <h2>Who We Are</h2>
        <p>
          Foodie Heaven is your go-to destination for delicious meals delivered
          right to your doorstep. Whether you're craving comfort food, healthy
          eats, or gourmet delights, we've partnered with the best local
          restaurants to bring you a heavenly food delivery experience.
        </p>

        <h2>Our Mission</h2>
        <p>
          Our mission is to bring joy through food—making it easy, fast, and
          enjoyable to satisfy your hunger with just a few taps. We believe
          everyone deserves a taste of heaven, no matter where they are.
        </p>

        <h2>Why Choose Us?</h2>
        <ul>
          <li>⚡ Fast & Reliable Delivery</li>
          <li>🍱 Curated Menus from Top Restaurants</li>
          <li>💳 Easy & Secure Payments</li>
          <li>🌍 Serving Multiple Cities Nationwide</li>
        </ul>
      </section>
    </div>
  );
};

export default About;
