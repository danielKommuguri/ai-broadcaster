import React from "react";
import { Search, User as UserIcon } from "lucide-react";
import "../App.css";

const Topbar = ({ collapsed }) => {
  return (
    <header className="topbar" data-collapsed={collapsed}>
      <div className="topbar-left">
      
      </div>

      <div className="topbar-center">
        <div className="search-bar" role="search">
          <Search className="search-icon" />
          <input type="text" placeholder="Search..." aria-label="Search" />
        </div>
      </div>

      <div className="topbar-right">
        <UserIcon />
      </div>
    </header>
  );
};

export default Topbar;
