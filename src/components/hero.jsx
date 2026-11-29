
import React from "react";
import "./hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <span className="hero-label">
          YOUR PROPERTY JOURNEY STARTS HERE
        </span>

        <h1>
          Find the Right Plot.
          <br />
          <span>Build Your Future.</span>
        </h1>

        <p className="hero-description">
          Discover and explore plots and land properties
          across Hyderabad using map-based search.
        </p>

        <div className="hero-buttons">
          <a href="#explore" className="hero-btn primary-btn">
            Explore Properties
            <span> →</span>
          </a>

          <a href="#list-property" className="hero-btn secondary-btn">
            List Your Property
          </a>
        </div>

        <div className="hero-location">
          <span className="location-dot"></span>
          Exploring properties across Hyderabad, Telangana
        </div>

      </div>

      <div className="hero-image-container">
        <div className="hero-image">
          <div className="image-overlay"></div>

          <div className="image-caption">
            <span>BHUNIVA</span>
            <p>Find a place that feels like yours.</p>
          </div>
        </div>
      </div>

    </section>
  );
}

export default Hero;
