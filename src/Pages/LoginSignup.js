import React, { useState } from "react";
import "../Pages/CSS/LoginSignup.css";

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">{isLogin ? "Login" : "Create Account"}</h2>
        <p className="auth-subtitle">
          {isLogin
            ? "Welcome back! Please login to continue."
            : "Join us today! Create an account to get started."}
        </p>

        {/* FORM */}
        <form className="auth-form">
          {/* SIGNUP NAME FIELD */}
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="auth-input"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            className="auth-input"
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="auth-input"
            required
          />

          {/* SIGNUP CONFIRM PASSWORD */}
          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              className="auth-input"
              required
            />
          )}

          <button type="submit" className="auth-btn">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* FOOTER LINKS */}
        <p className="switch-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span onClick={toggleForm} className="switch-link">
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>

        <div className="divider">
          <span>OR</span>
        </div>

        {/* Login with Google */}
        <button className="google-btn">
          <img
            src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
            alt="Google"
          />
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default LoginSignup;
