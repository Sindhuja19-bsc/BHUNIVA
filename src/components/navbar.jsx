
import React, { useState } from "react";
import "./navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      
<a href="#home" className="navbar-logo" onClick={closeMenu}>
  <img
    src="/bhuniva-logo.png"
    alt="BHUNIVA - Find Your Place. Build Your Future."
    className="logo-image"
  />
</a>


      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#how-it-works" onClick={closeMenu}>How It Works</a>
        <a href="#explore" onClick={closeMenu}>Explore Plots</a>
        <a href="#categories" onClick={closeMenu}>Categories</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
        <a href="#features" onClick={closeMenu}>
  Features
</a>
        <a href="#list-property" className="nav-button" onClick={closeMenu}>
          List Your Property
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
