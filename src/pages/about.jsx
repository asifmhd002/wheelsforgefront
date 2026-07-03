import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import lambor from "../assets/lambor.jpg";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

function About() {
  return (
    <>
      <Navbar />

     <div
  className="about-hero"
  id="about"
  style={{ backgroundImage: `url(${lambor})` }}
>

    <div className="about-overlay">
        <h1>
            ENGINEERING WHEELS
            <br />
            BEYOND EXPECTATIONS
        </h1>

        <p>
            Premium forged and flow-formed alloy wheels designed
            for enthusiasts who demand performance, precision and
            timeless aesthetics.
        </p>

       <Link to="/catalogue" className="alloy-btn">
    Search For Your Favorite Alloy
    <FaArrowRight className="btn-arrow" />
</Link>

    </div>

</div>



      {/* Story Section */}
<div className="about-content">

    <div className="about-container">

        <h2>Our Story</h2>

        <p>
            What started as a small vision in 2010 has grown into a brand
            trusted by enthusiasts, collectors and professionals who share
            our passion for automotive excellence. Every wheel represents
            years of research, refinement and dedication to creating
            products worthy of the vehicles they support.
        </p>

        <p>
            During our early years in the automotive market, we discovered
            a major challenge faced by enthusiasts — finding lightweight,
            durable and visually stunning wheels at an accessible price
            point. Many products available at the time sacrificed either
            strength, weight or design quality.
        </p>

        <p>
            We built our company to eliminate those compromises and deliver
            wheels that combine motorsport engineering with luxury
            aesthetics.
        </p>

        <p>
            Today our wheels are trusted by performance drivers, luxury
            vehicle owners and automotive enthusiasts around the world.
        </p>

        <p>
            Our engineering philosophy has always centered around one
            principle — performance should never come at the expense of
            reliability. Every design begins with extensive structural
            simulations, weight distribution studies and real-world road
            testing to ensure our wheels perform as beautifully as they
            look.
        </p>

        <p>
            Inspired by motorsport innovation and luxury automotive design,
            our team works relentlessly to push the boundaries of wheel
            technology. Advanced forging techniques, premium-grade aluminum
            alloys and precision CNC machining allow us to achieve superior
            strength while maintaining exceptional lightness and durability.
        </p>

        <p>
            Beyond engineering excellence, we believe a wheel should define
            the character of a vehicle. Every curve, spoke pattern and
            surface finish is carefully crafted to complement modern sports
            cars, luxury sedans and high-performance SUVs.
        </p>

        <p>
            Sustainability and responsible manufacturing also play an
            important role in our production process. By optimizing
            material usage and adopting efficient manufacturing practices,
            we strive to reduce waste while maintaining uncompromising
            quality.
        </p>

        <p>
            Looking toward the future, our mission remains unchanged:
            to create world-class alloy wheels that inspire confidence,
            enhance driving dynamics and elevate the appearance of every
            vehicle they are fitted to.
        </p>

    </div>

</div>

      <Footer />
    </>
  );
}

export default About;