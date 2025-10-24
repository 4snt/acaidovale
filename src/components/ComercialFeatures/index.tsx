import React from "react";
import "./ComercialFeatures.css";
import comercialimage from "../../assets/comercial/bannerimage1.jpg"
import { RequestEstimateButton } from '../estimatebutton';


const LiteComercialFeatures: React.FC = () => {
  return (
    <section className="commercial-features">
      <div className="feature-container">
        <div className="feature-text">
          <h2>Commercial Cleaning Services for Small Businesses</h2>
          <p style={{ fontSize: '1.1rem' }}>
            Whether you run a small business or corporate office, keeping it clean
            is important to maintain a healthy work environment, which benefits
            employees and can help your business attract new clients and customers.
          </p>
          <div style={{ marginTop: '20px' }}>
            <RequestEstimateButton />
          </div>
        </div>
        <div className="feature-image">
          <img src={comercialimage} alt="Cleaning Service" />
        </div>
      </div>

      <div className="popular-services">
        <h2>Popular Services</h2>
        <div className="service-options">
          <div className="service-card">
            <div className="icon">🧹</div>
            <h3>Recurring Cleaning</h3>
          </div>
          <div className="service-card">
            <div className="icon">🧼</div>
            <h3>One-Time Cleaning</h3>
          </div>
          <div className="service-card">
            <div className="icon">🧽</div>
            <h3>Occasional Cleaning</h3>
          </div>
        </div>
      </div>


    </section>
  );
};

export default LiteComercialFeatures;