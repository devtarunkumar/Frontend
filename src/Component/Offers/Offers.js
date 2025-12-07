import React from 'react'
import { useNavigate } from "react-router-dom"; 
import "./Offers.css";

export const Offers = () => {

  const navigate = useNavigate();   // ⭐ Used below

  return (
    <div className='offers'>
      <div className='offer-left'>
        <h1>Exclusive</h1>
        <h1>Offers for You</h1>
        <p>Only On Best Sellers Products</p>

        {/* ⭐ navigate USED → No warning */}
        <button onClick={() => navigate("/offers-page")}>
          Check Now
        </button>
      </div>

      <div className='offer-right'>
        <img 
          src="https://previews.123rf.com/images/sevalv/sevalv2003/sevalv200300800/142366947-cute-happy-asian-woman-in-yellow-sweater-jeans-inviting-use-promo-code-special-discount-offer-tilt.jpg"
          alt="Offers"
        />
      </div>
    </div>
  );
};
