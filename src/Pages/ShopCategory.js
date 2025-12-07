import React, { useContext } from "react";
import "./Shop.css";
import Item from "../Component/items/Item";
import { ShopContext } from "../Context/ShopContext";  

const ShopCategory = ({ banner, category }) => {
  const { getProductsByCategory } = useContext(ShopContext);

  const filteredItems = getProductsByCategory(category);

  return (
    <div className="shop-category">
      <img src={banner} alt="banner" className="category-banner" />

      <h2 className="category-title">{category.toUpperCase()} COLLECTION</h2>

      <div className="category-grid">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <Item
              key={item.id}
              item={item}
            />
          ))
        ) : (
          <p className="no-items">No items found.</p>
        )}
      </div>
    </div>
  );
};

export default ShopCategory;
