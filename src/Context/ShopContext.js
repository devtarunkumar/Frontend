import React, { createContext, useState } from "react";
import newCollectionData from "../Component/data/NewCollection.json";

export const ShopContext = createContext(null);

const ShopContextProvider = (props) => {

  // ------------------------
  // OLD LOGIC (UNCHANGED)
  // ------------------------

  const menItems = newCollectionData.men?.map(item => ({
    ...item,
    category: "men",
  })) || [];

  const womenItems = newCollectionData.women?.map(item => ({
    ...item,
    category: "women",
  })) || [];

  const kidsItems = newCollectionData.kids?.map(item => ({
    ...item,
    category: "kids",
  })) || [];

  const allProducts = [
    ...menItems,
    ...womenItems,
    ...kidsItems
  ];

  const getProductsByCategory = (category) => {
    return allProducts.filter(item => item.category === category);
  };

  // ------------------------
  // ⭐ NEW: CART SYSTEM
  // ------------------------

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQty = (id, qty) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: qty } : item
      )
    );
  };

  // ------------------------
  // EXPORT ALL OLD + NEW DATA
  // ------------------------

  return (
    <ShopContext.Provider
      value={{
        allProducts,
        getProductsByCategory,

        // NEW
        cart,
        addToCart,
        removeFromCart,
        updateQty,
      }}
    >
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
