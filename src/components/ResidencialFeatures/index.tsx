import React from "react";
import "./ResidencialFeatures.css";
import bannerresidential from "../../assets/residential/jj.jpg"
import { RequestEstimateButton } from '../estimatebutton';

const ResidencialFeatures: React.FC = () => {
  return (
    <section className="residential-features">
      <div className="feature-container">
        <div className="feature-text">
          <h2>Professional Residential Cleaning Services</h2>
          <p>
            Keep your home clean and organized with our specialized services.
            We offer customized solutions to meet your family's needs,
            ensuring a healthy and welcoming environment.
          </p>
          <div style={{ marginTop: '20px' }}>
            <RequestEstimateButton />
          </div>
        </div>
        <div className="feature-image">
          <img src={bannerresidential} alt="Limpeza Residencial" />
        </div>
      </div>

      <div className="popular-services">
        <h2>Popular Services</h2>
        <div className="service-options">
          <div className="service-card">
            <div className="icon">🧹</div>
            <h3>Weekly Cleaning</h3>
          </div>
          <div className="service-card">
            <div className="icon">🧼</div>
            <h3>Monthly Cleaning</h3>
          </div>
          <div className="service-card">
            <div className="icon">🧽</div>
            <h3>Post-Construction Cleaning</h3>
          </div>
          <div className="service-card">
            <div className="icon">🚚</div>
            <h3>Move Out Cleaning</h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResidencialFeatures; 