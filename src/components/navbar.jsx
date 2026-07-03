import React from "react";
import "../App.css";
import { Link } from "react-router-dom";
import { FaUserCircle, FaShoppingCart } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        Wheels<span>Forge</span>
      </div>

      {/* Navigation Links */}
    <ul className="nav-links">
  <li><Link to="/">Home</Link></li>
  <li><Link to="/catalogue">Catalogue</Link></li>
  <li><Link to="/services">Services</Link></li>
  <li><a href="#footer">Contact</a></li>
  <li><Link to="/about">About</Link></li>
</ul>

      {/* Right Side Icons */}
      <div className="nav-icons">
        <FaShoppingCart className="icon" />
        <FaUserCircle className="icon" />
      </div>
    </nav>
  );
}

export default Navbar;