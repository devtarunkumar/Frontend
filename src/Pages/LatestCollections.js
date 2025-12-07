import React from "react";
import "./CSS/LatestCollections.css";

import Item from "../Component/items/Item";

import allItems from "../Component/data/Allitems.json";  
// is JSON me 45 products honge (15 men, 15 women, 15 kids)

const LatestCollections = () => {
  return (
    <div className="latest-page">
      <h1>Latest Collections</h1>

      <div className="latest-grid">
        {allItems.map((item) => (
          <Item key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default LatestCollections;
