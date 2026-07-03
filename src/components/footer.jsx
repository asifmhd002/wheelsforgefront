import React from "react";
import "../App.css";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer" id="footer">

      <div className="footer-container">

        {/* Column 1 */}
        <div className="footer-column">
          <h2 className="footer-logo">WheelsForge</h2>
          <p>
            Premium forged wheels crafted for enthusiasts who
            demand style, performance and precision.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-column">
          <h3>Contact</h3>

          <div className="footer-item">
            <FaPhone />
            <span>+91 98765 43210</span>
          </div>

          <div className="footer-item">
            <FaEnvelope />
            <span>wheelsforge@gmail.com</span>
          </div>

          <div className="social-icons">
            <a
              href="https://instagram.com/wheelsforge"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="social-icon" />
            </a>

            <a
              href="https://youtube.com/@wheelsforge"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube className="social-icon" />
            </a>
          </div>
        </div>

        {/* Column 3 */}
        <div className="footer-column">
          <h3>Location</h3>

          <div className="footer-item">
            <FaMapMarkerAlt />
            <span>
              Headquarters <br />
              Trivandrum, Kerala, India
            </span>
          </div>
        </div>

      </div>

      <div className="footer-line"></div>

      <div className="footer-bottom">
        © 2026 WheelsForge. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;