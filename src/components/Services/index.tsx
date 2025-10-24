import React, { useState } from "react";
import "./Services.css";
import housecleaningsvg from "../../assets/icons/house-cleaning.svg"
import ComercialCleaningsvg from "../../assets/icons/comecial-cleaning.svg"
import whyhireussvg from "../../assets/icons/why-hire-us.svg"
import cleaningtipssvg from "../../assets/icons/cleaning-tips.svg"
import comercialcleaningimage from "../../assets/services/servicescomercialcleaning.jpg"
import residentialcleaningimage from "../../assets/services/servicesresidentialcleaning.jpg"
import whyhireusimage from "../../assets/services/whyhireusimage.jpg"
import cleaningtipsimage from "../../assets/services/cleaningtipsimage.jpg"

const services = [
  {
    title: "Residential Services",
    icon: housecleaningsvg,
    image: residentialcleaningimage,
  },
  {
    title: "Comercial Cleaning",
    icon: ComercialCleaningsvg,
    image: comercialcleaningimage,
  },
  {
    title: "Why Hire Us?",
    icon: whyhireussvg,
    image: whyhireusimage,
  },
  {
    title: "Cleaning Tips",
    icon: cleaningtipssvg,
    image: cleaningtipsimage,
  },
];

const allReviews = [
  {
    name: "Davis R.",
    rating: 5,
    comment:
      "Our cleaning team arrived promptly and started cleaning immediately. They were very friendly and took great care to ensure they did a good job.",
  },
  {
    name: "Sam F.",
    rating: 5,
    comment:
      "Wow! I'm so impressed with the cleaning team. This is the first time I had my home professionally cleaned, and it was amazing!",
  },
  {
    name: "Karen S.",
    rating: 4.5,
    comment:
      "The staff did an excellent job. The office was attentive to my request, and the cleaning team was thorough.",
  },
  {
    name: "Lucas M.",
    rating: 5,
    comment:
      "Exceptional service! The team was very professional and left my house sparkling clean. Highly recommend!",
  },
  {
    name: "Ana P.",
    rating: 4.8,
    comment:
      "Great experience from start to finish. The cleaners were punctual and did an amazing job. Will definitely use again.",
  },
  {
    name: "Carlos S.",
    rating: 5,
    comment:
      "I'm very satisfied with the service. The team was very thorough and paid attention to every detail. My house has never been so clean!",
  },
  {
    name: "Marina L.",
    rating: 4.7,
    comment:
      "The cleaning was excellent! The team was very polite and professional. I'm very happy with the results.",
  },
  {
    name: "Rafael C.",
    rating: 5,
    comment:
      "Fantastic service! The team was very efficient and left my house spotless. I will definitely recommend to my friends.",
  }
];

const Services: React.FC = () => {
  const [visibleReviews, setVisibleReviews] = useState(3);
  const [expanded, setExpanded] = useState(false);

  const toggleReviews = () => {
    if (expanded) {
      setVisibleReviews(3);
      setExpanded(false);
    } else {
      setVisibleReviews(allReviews.length);
      setExpanded(true);
    }
  };

  return (
    <section className="services-container">
      <h2 className="services-title">How We Can Meet Your Cleaning Needs</h2>
      <p className="services-description">
        We offer high-quality residential cleaning services with a personal touch. Our trained professionals ensure your home is spotless, leaving you with more time to enjoy life.
      </p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <img src={service.image} alt={service.title} className="service-image" />
            <div className="service-content">
              <div className="service-icon">
                <img src={service.icon} alt={service.title} />
              </div>
              <p className="service-title">{service.title} →</p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="reviews-title">Customer Reviews</h3>
      <div className="reviews-container">
        {allReviews.slice(0, visibleReviews).map((review, index) => (
          <div key={index} className="review-card">
            <p className="review-comment">"{review.comment}"</p>
            <p className="review-author">- {review.name}</p>
            <p className="review-rating">
              {Array.from({ length: Math.floor(review.rating) }, () => "⭐").join("")}
            </p>
          </div>
        ))}
      </div>

      <div className="services-cta">
        <button className="cta-button" onClick={toggleReviews}>
          {expanded ? "Show Less Reviews" : "View More Reviews"}
        </button>
      </div>
    </section>
  );
};

export default Services;
