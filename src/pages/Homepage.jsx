import React from "react";
import "../App.css";
import heroimage from "../assets/heroimage.png";
import heroVideo from "../assets/alloyintrovid.mp4";
import { Link } from "react-router-dom";

function Homepage() {
  return (
    <>
      {/* VIDEO HERO */}
      <div className="video-hero">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="background-video"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        <div className="video-overlay">
          <h1>ENTER THE WORLD OF FORGED EXCELLENCE</h1>
          <p>Premium Wheels • Precision Engineering • Timeless Design</p>
        </div>
      </div>

      {/* EXISTING HERO SECTION */}
      <section>
        <div className="hero-left" id="home">
          <h1>
            The Modern Way to
            <br />
            Upgrade Your Ride.
          </h1>

          <p>
            Experience precision engineering and architectural
            design for your vehicle. Explore our curated
            selection of premium forged wheels.
          </p>

          <Link to="/catalogue">
            <button className="hero-btn">
              BROWSE COLLECTION
            </button>
          </Link>
        </div>

        <div className="hero-right">
          <img src={heroimage} alt="Alloy Wheel" className="hero-image" />
        </div>
      </section>
    </>
  );
}

export default Homepage;