import React, { useState } from "react";
import "./NewsLetter.css";

export const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = () => {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setMessage("❌ Please enter a valid email address");
      return; 
    }

    // Optional: Save to localStorage
    let storedEmails = JSON.parse(localStorage.getItem("subscribers")) || [];
    storedEmails.push(email);
    localStorage.setItem("subscribers", JSON.stringify(storedEmails));

    setMessage("✔ Thank you for subscribing!");
    setEmail("");
  };

  return (
    <div className="newsletter">
      <h1>Get Exclusive Offers on your E-mail</h1>
      <p>Subscribe to our newsletter and stay updated</p>

      <div className="newsletter-form">
        <input
          type="email"
          placeholder="Enter your email address"
          className="newsletter-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="subscribe-btn" onClick={handleSubscribe}>
          Subscribe
        </button>
      </div>

      {message && <p className="newsletter-msg">{message}</p>}
    </div>
  );
};

export default NewsLetter;
