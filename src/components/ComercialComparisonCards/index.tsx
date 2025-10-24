import React from "react";
import "./ComparisonCards.css";

const ComercialComparisonCards: React.FC = () => {
  return (
    <div className="comparison-container">
      {/* Light Commercial Cleaning */}
      <div className="card light-clean">
        <h2>Light Commercial Cleaning</h2>
        <p>Basic Maintenance Cleaning</p>
        <hr />
        <ul>
          <li>✔ High Dusting</li>
          <li>✔ Vacuum Carpet and Rugs</li>
          <li>✔ Sweep and Mop Finished Floors</li>
          <li>✔ Clean Mirrors</li>
          <li>✔ Sanitize Bathrooms</li>
          <li>✔ Take Out Trash</li>
          <li>✔ Wipe Down Work Desks</li>
          <li>✔ Sanitize Door Handles & Light Switches</li>
          <li>✔ Dust Window Sills & Ledges</li>
          <li>✔ Wipe Cabinet Fronts</li>
        </ul>
        <button className="btn">Weekly Discounts Available</button>
      </div>

      {/* Deep Commercial Cleaning */}
      <div className="card deep-clean">
        <h2>Deep Commercial Cleaning</h2>
        <p>Extra Focus on Details</p>
        <hr />
        <ul>
          <li>✔ High Dusting</li>
          <li>✔ Vacuum Carpet and Rugs</li>
          <li>✔ Sweep and Mop Finished Floors</li>
          <li>✔ Clean Mirrors</li>
          <li>✔ Extra Time on Bathrooms</li>
          <li>✔ Take Out Trash & Clean Trash Cans</li>
          <li>✔ Detail Clean Work Desks</li>
          <li>✔ Detail Clean Countertops & Tables</li>
          <li>✔ Sanitize Door Handles & Light Switches</li>
          <li>✔ Dust Window Sills & Ledges</li>
          <li>✔ Wipe Cabinet Fronts</li>
          <li>✔ Baseboards Cleaned</li>
        </ul>
        <button className="btn">For New Clients</button>
      </div>
    </div>
  );
};

export default ComercialComparisonCards;
