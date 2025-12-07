import React from "react";
import { Hero } from "../Component/Hero/Hero";
import { Offers } from "../Component/Offers/Offers";
import { NewCollection } from "../Component/NewCollections/NewCollection";
import womenData from "../Component/data/NewCollection.json";
import Item from "../Component/items/Item";
import "./Shop.css";
import NewsLetter from "../Component/NewsLetter/NewsLetter";

const Shop = () => {
  const handleClick = (id) => {
    console.log("Clicked item ID:", id);
  };

  // FIXED ✔ json filtering
  const womenItems = womenData.women || [];

  return (
    <div className="shop-container">
      <Hero />

      <div className="shop-title-section">
        <h2 className="shop-title">Popular In Women</h2>
        <hr className="shop-title-line" />
      </div>

      <div className="shop-grid">
        {womenItems.map((item) => (
          <Item key={item.id} item={item} onClick={handleClick} />
        ))}
      </div>

      <Offers />
      <NewCollection />
      <NewsLetter />
    </div>
  );
};

export default Shop;
