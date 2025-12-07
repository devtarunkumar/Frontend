import React from "react";
import "./NewCollection.css";
import newCollectionData from "../data/NewCollection.json";
import { useNavigate } from "react-router-dom";

export const NewCollection = () => {
  const navigate = useNavigate();

  // Combine men + women + kids data into one array
  const allItems = [
    ...newCollectionData.men,
    ...newCollectionData.women,
    ...newCollectionData.kids
  ];

  return (
    <div className="new-collection">
      <h1>NEW COLLECTIONS</h1>
      <hr />

      <div className="collections">
        {allItems.map((item) => (
          <div className="collection-item" key={item.category + "-" + item.id}>
            <img src={item.image} alt={item.name} className="collection-img" />
            <h3 className="collection-name">{item.name}</h3>

            <div className="collection-prices">
              <span className="new-price">₹{item.newPrice}</span>
              <span className="old-price">₹{item.oldPrice}</span>
            </div>

            <button
              className="check-btn"
              onClick={() => navigate(`/product/${item.category}/${item.id}`)}
            >
              Check More Items
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewCollection;
