import React from "react";
import "./Footer.css";
import { FaInstagram, FaWhatsapp, FaPinterest } from "react-icons/fa";

export const Footer = () => {
  return (
    <div className="footer">
        <div className="footer-container">

      {/* 🔹 Footer Logo Section */}
      <div className="footer-logo">
        <h2>SHOPPER</h2>
        <p>Your one-stop destination for latest fashion trends</p>
      </div>

      {/* 🔹 Footer Links */}
      <ul className="footer-links">
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      {/* 🔹 Social Icons */}
      <div className="footer-social">
        <FaInstagram className="social-icon" />
        <FaWhatsapp className="social-icon" />
        <FaPinterest className="social-icon" />
      </div>

      {/* 🔹 Copyright Section */}
      <div className="footer-copyright">
        <hr />
        <p>Copyright © 2025 SHOPPER. All Rights Reserved.</p>
      </div>
        </div>

    </div>
  );
};

export default Footer;
