import React from "react";
import "./ResidentialCards.css";

const ResidentialComparisonCards: React.FC = () => {
  return (
    <div className="comparison-container">
      {/* Regular Residential Cleaning */}
      <div className="card regular-clean">
        <h2>Regular Residential Cleaning</h2>
        <p>Weekly/Monthly Maintenance</p>
        <hr />
        <ul>
          <li>✔ Dusting All Surfaces</li>
          <li>✔ Vacuuming Carpets & Rugs</li>
          <li>✔ Mopping Hard Floors</li>
          <li>✔ Cleaning Bathrooms</li>
          <li>✔ Wiping Kitchen Surfaces</li>
          <li>✔ Emptying Trash Bins</li>
          <li>✔ Cleaning Mirrors</li>
          <li>✔ Changing Bed Linens</li>
        </ul>
        <button className="btn">Book Now</button>
      </div>

      {/* Deep Residential Cleaning */}
      <div className="card deep-clean">
        <h2>Deep Residential Cleaning</h2>
        <p>Thorough Cleaning Service</p>
        <hr />
        <ul>
          <li>✔ All Regular Cleaning Services</li>
          <li>✔ Cleaning Inside Appliances</li>
          <li>✔ Detailed Kitchen Cleaning</li>
          <li>✔ Cleaning Inside Cabinets</li>
          <li>✔ Washing Windows</li>
          <li>✔ Cleaning Light Fixtures</li>
          <li>✔ Baseboard Cleaning</li>
          <li>✔ Carpet Spot Treatment</li>
        </ul>
        <button className="btn">Get a Quote</button>
      </div>

      {/* Moving Out Cleaning */}
      <div className="card move-out">
        <h2>Moving Out Cleaning</h2>
        <p>Complete Property Cleanup</p>
        <hr />
        <ul>
          <li>✔ All Deep Cleaning Services</li>
          <li>✔ Cleaning Inside Oven & Fridge</li>
          <li>✔ Cleaning Wardrobes & Closets</li>
          <li>✔ Wall Washing</li>
          <li>✔ Cleaning Behind Furniture</li>
          <li>✔ Removing Limescale & Stains</li>
          <li>✔ Final Inspection</li>
          <li>✔ Move-Out Certification</li>
        </ul>
        <button className="btn">Schedule Service</button>
      </div>
    </div>
  );
};

export default ResidentialComparisonCards; 