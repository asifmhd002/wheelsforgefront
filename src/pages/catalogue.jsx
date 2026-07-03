import React from 'react';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Catalogue() {
  return (
    <>
      <Navbar />

      <div className='catalogue-container' id='catalogue'>

    <div className='catahead'>
        <h1>Engineered Performance</h1>

        <p>
          Precision-forged alloy wheels designed for unparalleled
          structural integrity and aesthetic clarity.
        </p>
    </div>

    {/* Filter Section */}
<div className="filter-bar">

  {/* Left Side Filters */}
  <div className="filter-left">

    <div className="filter-group">
      <label>Size</label>

      <select className="filter-select">
        <option>All Sizes</option>
        <option>17 Inch</option>
        <option>18 Inch</option>
        <option>19 Inch</option>
        <option>20 Inch</option>
        <option>21 Inch</option>
        <option>22 Inch</option>
      </select>
    </div>

    <div className="filter-group">
      <label>Style</label>

      <select className="filter-select">
        <option>All Styles</option>
        <option>Performance</option>
        <option>Luxury</option>
        <option>Track</option>
        <option>Classic</option>
        <option>Offroad</option>
      </select>
    </div>

    <div className="filter-tag">
      Performance ✕
    </div>

  </div>

  {/* Right Side */}
  <div className="filter-right">
    <span>Showing 24 results</span>

    <div className="view-icons">
      ⊞ ☰
    </div>
  </div>

</div>



<div className="wheel-grid">

  {/* Card 1 */}
  <div className="wheel-card">

    <div className="badge">New Arrival</div>

    <img 
            src="src/assets/wheel1.jpg" 
            alt="Forge Series One Featured Design" 
            className="featured-image"
          />

    <div className="wheel-content">

      <div className="wheel-title-row">
        <h2>APEX-10 FORGED</h2>
        <span>Rs.35000</span>
      </div>

      <p>
        Ultra-lightweight monoblock construction optimized for
        high-performance track use and ventilation.
      </p>

      <div className="wheel-tags">
        <span>19" - 21"</span>
        <span>Satin Black</span>
      </div>

      <button className="wheel-btn">
        VIEW DETAILS
      </button>

    </div>

  </div>

  {/* Card 2 */}
  <div className="wheel-card">

    <img 
            src="src/assets/wheel2.jpg" 
            alt="Forge Series One Featured Design" 
            className="featured-image"
          />

    <div className="wheel-content">

      <div className="wheel-title-row">
        <h2>TITAN-X MESH</h2>
        <span>Rs.28000</span>
      </div>

      <p>
        A modern reinterpretation of the classic mesh design,
        featuring intricate structural ribbing and weight
        reduction pockets.
      </p>

      <div className="wheel-tags">
        <span>20" Only</span>
        <span>Brushed Titanium</span>
      </div>

      <button className="wheel-btn">
        VIEW DETAILS
      </button>

    </div>

  </div>

  {/* Card 3 */}
  <div className="wheel-card">

    <img 
            src="src/assets/wheel3.jpg" 
            alt="Forge Series One Featured Design" 
            className="featured-image"
          />

    <div className="wheel-content">

      <div className="wheel-title-row">
        <h2>NEXUS DEEP-5</h2>
        <span>Rs.30000</span>
      </div>

      <p>
        Aggressive concavity paired with a minimalist 5-spoke
        layout for a timeless yet contemporary silhouette.
      </p>

      <div className="wheel-tags">
        <span>18" - 20"</span>
        <span>Liquid Silver</span>
      </div>

      <button className="wheel-btn">
        VIEW DETAILS
      </button>

    </div>

  </div>



  {/* Card 4 */}
<div className="wheel-card">

  <img 
    src="src/assets/wheel4.jpg" 
    alt="Vortex RS-7 Alloy Wheel" 
    className="featured-image"
  />

  <div className="wheel-content">

    <div className="wheel-title-row">
      <h2>VORTEX RS-7</h2>
      <span>Rs.36000</span>
    </div>

    <p>
      Lightweight 7-spoke architecture engineered for precise
      handling and an aggressive motorsport appearance.
    </p>

    <div className="wheel-tags">
      <span>19" - 21"</span>
      <span>Matte Graphite</span>
    </div>

    <button className="wheel-btn">
      VIEW DETAILS
    </button>

  </div>

</div>


{/* Card 5 */}
<div className="wheel-card">

  <img 
    src="src/assets/wheel5.jpg" 
    alt="Titan Mesh-X Alloy Wheel" 
    className="featured-image"
  />

  <div className="wheel-content">

    <div className="wheel-title-row">
      <h2>TITAN MESH-X</h2>
      <span>Rs.42000</span>
    </div>

    <p>
      Premium multi-spoke mesh design delivering exceptional
      rigidity with a luxurious European-inspired aesthetic.
    </p>

    <div className="wheel-tags">
      <span>20" - 22"</span>
      <span>Gloss Black</span>
    </div>

    <button className="wheel-btn">
      VIEW DETAILS
    </button>

  </div>

</div>


{/* Card 6 */}
<div className="wheel-card">

  <img 
    src="src/assets/wheel6.jpg" 
    alt="Apex Velocity-10 Alloy Wheel" 
    className="featured-image"
  />

  <div className="wheel-content">

    <div className="wheel-title-row">
      <h2>APEX VELOCITY-10</h2>
      <span>Rs.39000</span>
    </div>

    <p>
      Aerodynamic split 10-spoke profile crafted to combine
      high-speed stability with premium road presence.
    </p>

    <div className="wheel-tags">
      <span>18" - 21"</span>
      <span>Bronze Metallic</span>
    </div>

    <button className="wheel-btn">
      VIEW DETAILS
    </button>

  </div>

</div>

</div>

</div>
      <Footer />
    </>
  );
}

export default Catalogue;