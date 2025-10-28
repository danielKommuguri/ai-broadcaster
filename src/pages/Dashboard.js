import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "../App.css";

const Dashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [selectedSection, setSelectedSection] = useState("Welcome to your Dashboard");


  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 900) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={`dashboard-page default-bg ${collapsed ? "collapsed" : ""}`}>
      <video className="bg-video" autoPlay muted loop>
        <source src="/gallery/videos/video-bg-blk.mp4" type="video/mp4" />
      </video>

      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
        onSelect={(section) => setSelectedSection(section)}
      />

      <div className="main-section">
        <Topbar collapsed={collapsed} />
        <div className="dashboard-content" role="main">
          <h2 className="dashboard-title">{selectedSection}</h2>
          <p className="dashboard-text">This is the {selectedSection} section content.</p>

      
          <div style={{ height: "1200px" }}></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
