import React from "react";
import "./Offerpage.css";

const OffersPage = () => {
  return (
    <div className="offers-page">

      {/* ⭐ Big Realistic Banner Image */}
      <div className="offer-banner">
        <img
          src="https://www.shutterstock.com/image-vector/today-offer-tag-speech-bubbles-260nw-2303643603.jpg"
          alt="Offers Banner"
        />
      </div>

      <h1>Today’s Special Discounts</h1>
      <p>Grab the best deals on clothing, electronics, grooming & more!</p>

      <div className="offer-grid">

        <div className="offer-card">
          <h3>🔥 Flat 50% Off on Clothing</h3>
          <p>Trendy shirts, jeans, winter wear & more.</p>
        </div>

        <div className="offer-card">
          <h3>⚡ 40% Off on Electronics</h3>
          <p>Smartwatches, earbuds, powerbanks.</p>
        </div>

        <div className="offer-card">
          <h3>🎁 Buy 1 Get 1 Free</h3>
          <p>Men Grooming & Skincare Products.</p>
        </div>

        <div className="offer-card">
          <h3>💥 30–60% Off on Shoes</h3>
          <p>Sports shoes, sneakers & casual footwear.</p>
        </div>

      </div>
    </div>
  );
};

export default OffersPage;
