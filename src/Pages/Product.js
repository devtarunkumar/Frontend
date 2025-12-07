import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";
import "../Pages/CSS/Product.css";

const Product = () => {
  const { category, id } = useParams();

  // CONTEXT
  const { allProducts, addToCart } = useContext(ShopContext);

  // TOAST STATE
  const [showToast, setShowToast] = useState(false);

  // FIND PRODUCT
  const product = allProducts
    .filter((p) => p.category === category)
    .find((item) => item.id === Number(id));

  const [selectedSize, setSelectedSize] = useState(null);

  if (!product) {
    return <h2 className="no-product">Product not found.</h2>;
  }

  return (
    <>
      {/* 🔔 TOAST MESSAGE */}
      {showToast && (
        <div className="toast-box">
          🛒 Item added successfully!
        </div>
      )}

      <div className="product-details">
        {/* LEFT IMAGE */}
        <div className="product-left">
          <img src={product.image} alt={product.name} className="product-image" />
        </div>

        {/* RIGHT DETAILS */}
        <div className="product-right">
          <h2 className="product-name">{product.name}</h2>

          {/* RATING */}
          <div className="rating">
            ⭐⭐⭐⭐☆ <span className="rating-count">(428 Reviews)</span>
          </div>

          {/* PRICES */}
          <p className="product-prices">
            <span className="new-price">₹{product.newPrice}</span>
            <span className="old-price">₹{product.oldPrice}</span>
          </p>

          {/* SIZE ONLY FOR CLOTHES */}
          {(product.category === "men" ||
            product.category === "women" ||
            product.category === "kids") && (
              <div className="size-box">
                <h4>Select Size:</h4>
                <div className="size-options">
                  {["S", "M", "L", "XL", "XXL"].map((size) => (
                    <button
                      key={size}
                      className={`size-btn ${selectedSize === size ? "active" : ""}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

          {/* DESCRIPTION */}
          <p className="product-desc">
            Premium quality stylish product.
            ✓ Comfortable material
            ✓ Long-lasting
            ✓ Trendy design
            ✓ Skin-friendly
          </p>

          {/* BUTTONS */}
          <div className="buttons">
            <button
              className="add-cart-btn"
              onClick={() => {
                addToCart(product);
                alert("Item added successfully!");
                setShowToast(true);

                // AUTO HIDE AFTER 2 SECONDS
                setTimeout(() => setShowToast(false), 2000);
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
