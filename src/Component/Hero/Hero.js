import React from "react";
import "./Hero.css";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-left">
          <h4 className="hero-tagline">NEW ARRIVALS ONLY</h4>
          <h1 className="hero-title">
            SUMMER <span>SALE</span>
          </h1>
          <p className="hero-subtitle">UP TO 50% OFF</p>

          <button className="hero-btn" onClick={() => navigate("/latest")}>
            Latest Collections <FaArrowRight size={18} />
          </button>
        </div>

        <div className="hero-right">
          <img
            src="https://media.istockphoto.com/id/1193750118/photo/beautiful-asian-woman-carrying-colorful-bags-shopping-online-with-mobile-phone.jpg?s=612x612&w=0&k=20&c=j1SpSX7c3qzBrUT5f7HRoOfxQnPxZY_c6yb3AvXA5f8="
            alt="Shopping"
          />
        </div>
      </div>
    </section>
  );
};
