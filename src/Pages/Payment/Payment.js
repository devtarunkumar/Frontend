import React from "react";
import "./Payment.css";

const Payment = () => {
  return (
    <div className="payment-page">
      <h1>Payment Details</h1>

      <form className="payment-form">
        <label>Full Name</label>
        <input type="text" placeholder="Enter your name" required />

        <label>Address</label>
        <input type="text" placeholder="Enter your address" required />

        <label>Card Number</label>
        <input type="text" placeholder="xxxx-xxxx-xxxx-xxxx" required />

        <label>Expiry Date</label>
        <input type="month" required />

        <label>CVV</label>
        <input type="password" maxLength="3" required />

        <button type="submit" className="pay-btn">Pay Now</button>
      </form>
    </div>
  );
};

export default Payment;
