import React from "react";
import "./Features.css";
import featuresimage from "../../assets/features/featuresimage.jpg"

const features = [
  {
    title: "Our Commitment to Spotless Results",
    description:
      "With decades of expertise, we know how to deliver a flawless clean that fits your budget and schedule. Not satisfied? We’ll make it right—guaranteed!",
  },
  {
    title: "Trusted and Screened Cleaning Professionals",
    description:
      "Our employees are trained, insured and background checked for peace of mind. We are locally owned and operated.",
  },
  {
    title: "Customized Cleaning",
    description:
      "Don't settle for a one-size-fits-all approach to cleaning. Let us create a customized cleaning plan tailored to your needs.",
  },
];

const photo = [
  {
    photo: featuresimage, 
  },
];

const Features: React.FC = () => {
  return (
    <section className="features-container">
      <div className="features-content">
        <div className="features-list" style={{ fontSize: '1.5em' }}>
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <span className="feature-icon">✔</span>
              <div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="features-image">
          <img
            src = {photo[0].photo}
            alt="Cleaning Service"
            className="responsive-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
