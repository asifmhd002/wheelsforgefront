import React from 'react';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Services() {
  return (

    <>

    <Navbar />

    <section className="services-section" id='services'>

      <div className="services-container">

        {/* Left Side */}
        <div className="service-form-card">

          <h2>Send an Inquiry</h2>

          <div className="input-row">

            <div className="input-group">
              <label>FULL NAME</label>
              <input type="text" placeholder="John Doe" />
            </div>

            <div className="input-group">
              <label>EMAIL ADDRESS</label>
              <input type="email" placeholder="john@example.com" />
            </div>

          </div>

          <div className="input-group message-group">
            <label>MESSAGE</label>

            <textarea
              placeholder="Tell us about your vehicle model and fitment concerns..."
            ></textarea>
          </div>

          <button className="send-btn">
            SEND MESSAGE
          </button>

        </div>

        {/* Right Side */}
        <div className="service-info">

          <div className="info-card">
            <div className="icon-box">
              <FaMapMarkerAlt />
            </div>

            <div>
              <span>HEADQUARTERS</span>
              <h3>
                Kowdiar
                <br />
                Trivandrum, Kerala, India
              </h3>
            </div>
          </div>

          <div className="info-card">
            <div className="icon-box">
              <FaPhoneAlt />
            </div>

            <div>
              <span>DIRECT LINE</span>
              <h3>+91 98765 43210</h3>
              <p>Mon-Fri, 08:00 - 18:00 CET</p>
            </div>
          </div>

          <div className="info-card">
            <div className="icon-box">
              <FaEnvelope />
            </div>

            <div>
              <span>SUPPORT EMAIL</span>
              <h3>wheelsforge@gmail.com</h3>
            </div>
          </div>

          <div className="map-card">
            <a
  href="https://maps.app.goo.gl/7XNdVpZynjPeMTNAA"
  target="_blank"
  rel="noopener noreferrer"
>
  <button>VIEW ON GOOGLE MAPS</button>
</a>
          </div>

        </div>

      </div>

    </section>

    <Footer />
    </>
  );
}

export default Services;