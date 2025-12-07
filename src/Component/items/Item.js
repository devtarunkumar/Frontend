import React from "react";
import { useNavigate } from "react-router-dom";
import "./Item.css";

const Item = ({ item, onClick }) => {
  const navigate = useNavigate();

  if (!item) return null;

  const { id, image, name, newPrice, oldPrice } = item;

  return (
    <div className="item">
      <img src={image} alt={name} className="item-image" />
      <h3 className="item-name">{name}</h3>

      <div className="item-prices">
        <span className="new-price">₹{newPrice}</span>
        <span className="old-price">₹{oldPrice}</span>
      </div>

      <button
        className="view-btn"
        onClick={() => navigate(`/product/${item.category}/${item.id}`)}
  
      >
        Buy Now
      </button>
    </div>
  );
};

export default Item;
