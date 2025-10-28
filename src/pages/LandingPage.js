import React from "react";
import Navbar from "../components/Navbar";
import MenuBar from "../components/MenuBar";
import BannerSlideshow from "../components/BannerSlideshow";
import { useNavigate } from "react-router-dom";
import "../App.css";

const LandingPage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/dashboard");
  };

  return (
    <div className="landing-page default-bg">
      <video className="bg-video" autoPlay muted loop>
        <source src="/gallery/videos/video-bg-blk.mp4" type="video/mp4" />
      </video>
      <div className="container">
        <Navbar />
        <hr className="hr-gradient" />
        <MenuBar />

        <section className="banner row align-items-center">
          <div className="banner-text col-lg-6 col-md-12  ">
            <h2>
              The data and <br /> AI leader for you
            </h2>
            <p>
              Transform how you engage audiences with advanced AI broadcasting
              tools.
            </p>
            <button className="primary-btn" onClick={handleGetStarted}>
              Explore AI Broadcasters
            </button>
          </div>

          <BannerSlideshow />
        </section>
        <section className="first-section"></section>
      </div>
    </div>
  );
};

export default LandingPage;
