import React from "react";
import "./App.css";
import brandLogo from "../public/images/brand-logo.png";
import navArrowIcon from "../public/images/nav-arrow-icon.png";
import heroImage from "../public/images/right-side-herosection.png";

const App = () => {
  return (
    <div className="main-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="brand-icon">
          <img src={brandLogo} alt="brand-logo" />
        </div>

        <div className="navigation-part">
          {["Services", "Technologies", "Hire Developer", "Industries", "Company", "Contact us"].map((item) => (
            <div className="nav-item" key={item}>
              <a href="#">{item}</a>
              <img src={navArrowIcon} alt="nav-arrow-icon" />
            </div>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="left-part">
          <p className="small-text">Web Designing and Development</p>
          <p className="heading">
            We challenge grandeur and perfectness standard
          </p>
          <p className="desc">
            Construct versatile and well-tested web applications that are ready
            to handle millions of users with top web designers and developers.
          </p>
          <button className="view-btn">View More</button>
        </div>

        <div className="right-part">
          <img src={heroImage} alt="hero-section" />
        </div>
      </div>
    </div>
  );
};

export default App;
