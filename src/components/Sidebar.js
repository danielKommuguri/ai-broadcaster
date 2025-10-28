import React from "react";
import {
  Menu,
  Briefcase,
  Video,
  Radio,
  FileText,
  Image,
  Bot,
  Users,
  BarChart3,
  Settings,
} from "lucide-react";
import "../App.css";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ collapsed, onToggle, onSelect }) => {
    const navigate = useNavigate();
  return (
    
    <aside
      className={`sidebar ${collapsed ? "collapsed" : ""}`}
      aria-expanded={!collapsed}
    >
      <div className="sidebar-header">
      
        <div className="logo-wrap" onClick={() => navigate("/")}>
          {!collapsed && (
            <img
              src="/gallery/images/logo.png"
              alt="Logo"
              className="logo-img2"
              style={{ cursor: "pointer" }}
            />
          )}
        </div>

       
        <button
          className="toggle-btn"
          onClick={onToggle}
          aria-label="Toggle sidebar"
        >
          <Menu />
        </button>
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        <div className="sidebar-section">
          <div className="sidebar-heading">Dashboard</div>
          <ul>
            <li onClick={() => onSelect("Jobs")}>
              <Briefcase className="gradient-icon" />
              {!collapsed && <span className="item-label">Jobs</span>}
            </li>
          </ul>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-heading">Content Studio</div>
          <ul>
            <li onClick={() => onSelect("Video Studio")}>
              <Video className="gradient-icon" />
              {!collapsed && <span className="item-label">Video Studio</span>}
            </li>
            <li onClick={() => onSelect("News Hub")}>
              <Radio className="gradient-icon" />
              {!collapsed && <span className="item-label">News Hub</span>}
            </li>
            <li onClick={() => onSelect("Documents")}>
              <FileText className="gradient-icon" />
              {!collapsed && <span className="item-label">Documents</span>}
            </li>
            <li onClick={() => onSelect("Images")}>
              <Image className="gradient-icon" />
              {!collapsed && <span className="item-label">Images</span>}
            </li>
            <li onClick={() => onSelect("AI Assistants")}>
              <Bot className="gradient-icon" />
              {!collapsed && <span className="item-label">AI Assistants</span>}
            </li>
          </ul>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-heading">Broadcasters</div>
          <ul>
            <li onClick={() => onSelect("Manage")}>
              <Users className="gradient-icon" />
              {!collapsed && <span className="item-label">Manage</span>}
            </li>
            <li onClick={() => onSelect("Analytics")}>
              <BarChart3 className="gradient-icon" />
              {!collapsed && <span className="item-label">Analytics</span>}
            </li>
            <li onClick={() => onSelect("Settings")}>
              <Settings className="gradient-icon" />
              {!collapsed && <span className="item-label">Settings</span>}
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
