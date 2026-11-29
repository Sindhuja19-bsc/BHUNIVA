
import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-brand">
          <a href="#home">
            <img
              src="/bhuniva-logo.png"
              alt="BHUNIVA Logo"
              className="footer-logo"
            />
          </a>

          <p>
            Find Your Place. Build Your Future.
          </p>

          <p className="footer-description">
            Discover and explore plots and land properties
            across Hyderabad with BHUNIVA.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#explore">Explore Plots</a>
          <a href="#categories">Categories</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact Us</a>
        </div>

        <div className="footer-links">
          <h3>Company</h3>
          <a href="#contact">About Us</a>
          <a href="#contact">Contact Us</a>
          <a href="#contact">Privacy Policy</a>
          <a href="#contact">Terms and Conditions</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>AMIK PRIVATE LIMITED</p>
          <p>Hyderabad, Telangana, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} BHUNIVA.
          All Rights Reserved.
        </p>
        <p>Powered by AMIK PRIVATE LIMITED</p>
      </div>
    </footer>
  );
}

export default Footer;
