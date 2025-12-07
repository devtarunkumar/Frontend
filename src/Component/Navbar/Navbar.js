import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import './Navbar.css';
import { ShopContext } from "../../Context/ShopContext";

export const Navbar = () => {

  // ⭐ MUST BE INSIDE COMPONENT
  const { cart } = useContext(ShopContext);

  // Total cart Quantity
  const totalQty = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <nav className="navbar">
      <h2 className="navbar-title">ShopNow</h2>

      <ul className="navbar-list">
        <li className="navbar-item"><Link to='/'>Shop</Link></li>
        <li className="navbar-item"><Link to='/men'>Men</Link></li>
        <li className="navbar-item"><Link to='/women'>Women</Link></li>
        <li className="navbar-item"><Link to='/kids'>Kids</Link></li>
      </ul>

      <div className="navbar-buttons">
        <Link to='/login'>
          <button className="btn login-btn">Login</button>
        </Link>

        <Link to='/cart'>
          <button className="btn cart-btn" aria-label="Cart">
            <FaShoppingCart size={20} />

            {/* ⭐ Dynamic cart count */}
            <span className="cart-count">{totalQty}</span>
          </button>
        </Link>
      </div>
    </nav>
  );
};
