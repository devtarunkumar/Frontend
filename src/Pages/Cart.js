import React, { useContext, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useNavigate } from "react-router-dom"; 
import "./CSS/Cart.css";

const Cart = () => {
  const { cart, removeFromCart, updateQty } = useContext(ShopContext);
  const navigate = useNavigate(); 

  const [promoCode, setPromoCode] = useState("");
  const [discountMsg, setDiscountMsg] = useState("");

  const handleApplyPromo = () => {
    if (promoCode === "DISCOUNT10") {
      setDiscountMsg("Promo applied! 10% discount added.");
    } else {
      setDiscountMsg("Invalid promo code.");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart-box">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
          alt="Empty Cart"
          className="empty-cart-img"
        />

        <h2>Your Cart is Empty</h2>
        <p>Looks like you haven't added anything yet.</p>

        <button className="shop-now-btn" onClick={() => navigate("/")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.name} className="cart-img" />
          <div className="cart-info">
            <h3>{item.name}</h3>
            <p>Price: ₹{item.newPrice}</p>

            {/* Qty Buttons */}
            <div className="qty-buttons">
              <button
                className="qty-btn"
                onClick={() =>
                  updateQty(item.id, item.qty > 1 ? item.qty - 1 : 1)
                }
              >
                −
              </button>
              <span className="qty-number">{item.qty}</span>
              <button
                className="qty-btn"
                onClick={() => updateQty(item.id, item.qty + 1)}
              >
                +
              </button>
            </div>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {/* Promo Code Section */}
      <div className="promo-box">
        <input
          type="text"
          placeholder="Enter promo code"
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value)}
          className="promo-input"
        />
        <button className="apply-btn" onClick={handleApplyPromo}>
          Apply
        </button>
        {discountMsg && <p className="discount-msg">{discountMsg}</p>}
      </div>

      {/* TOTAL + BUY BOX */}
      <div className="total-box">
        <h2 className="total">
          Total Amount: ₹
          {cart.reduce((acc, item) => acc + item.newPrice * item.qty, 0)}
        </h2>

        <button className="buy-btn" onClick={() => navigate("/payment")}>
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default Cart;
