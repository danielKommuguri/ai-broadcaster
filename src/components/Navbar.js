import React from "react";
import {  LogIn, User } from "lucide-react";

const Navbar = () => {
  return (
    <header className="top-header">
      <div className="logo-section">
        <div className="logo-img">
          <img src="/gallery/images/logo.png" alt="Logo" />
        </div>
        <div className="dividerlog"></div>
        <div className="logo-txt">
          <h2>Unified governance for data and AI</h2>
        </div>
      </div>

      <div className="user-section">
        <div className="nav-right">
          <User className="gradient-icon" />
          <LogIn className="gradient-icon" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
