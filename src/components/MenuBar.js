import React from "react";
import { useNavigate } from "react-router-dom";

const MenuBar = () => {
    const navigate = useNavigate();
  
    const handleGetStarted = () => {
      navigate("/dashboard");
    };
  return (
    <nav className="menu-bar">
      <div className="menu-left">
        <a href="#">
          <span>Use Cases</span>
        </a>
        <a href="#">
          <span>Customers</span>
        </a>
        <a href="#">
          <span>Partners</span>
        </a>
        <a href="#">
          <span>Learn</span>
        </a>
        <a href="#">
          <span>About Us</span>
        </a>
      </div>
      <div className="menu-right">
        <button className="primary-btn" onClick={handleGetStarted}>Explore AI Broadcasters</button>
        <button className="primary-btn">Book My Demo</button>
      </div>
    </nav>
  );
};

export default MenuBar;
