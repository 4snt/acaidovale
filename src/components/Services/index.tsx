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
    title: "Açaí Tradicional",
    icon: housecleaningsvg,
    image: residentialcleaningimage,
  },
  {
    title: "Açaí com Toppings",
    icon: ComercialCleaningsvg,
    image: comercialcleaningimage,
  },
  {
    title: "Combo Família",
    icon: whyhireussvg,
    image: whyhireusimage,
  },
  {
    title: "Dicas de Consumo",
    icon: cleaningtipssvg,
    image: cleaningtipsimage,
  },
];

const allReviews = [
  {
    name: "João D.",
    rating: 5,
    comment:
      "O melhor açaí de Diamantina! Entrega super rápida e sabor incrível. Recomendo demais!",
  },
  {
    name: "Maria F.",
    rating: 5,
    comment:
      "Açaí fresquinho, chegou gelado e do jeito que pedi. Atendimento nota 10!",
  },
  {
    name: "Pedro S.",
    rating: 4.8,
    comment:
      "Monte seu açaí como quiser, várias opções de toppings. Delivery eficiente!",
  },
  {
    name: "Ana P.",
    rating: 5,
    comment:
      "Experiência excelente, sabor tradicional e entrega rápida. Voltarei a pedir!",
  },
  {
    name: "Lucas M.",
    rating: 5,
    comment:
      "Combo família é perfeito para o fim de semana. Todo mundo adorou!",
  },
  {
    name: "Marina L.",
    rating: 4.7,
    comment:
      "Açaí do Vale é referência em Diamantina. Atendimento sempre cordial.",
  },
  {
    name: "Rafael C.",
    rating: 5,
    comment:
      "Pedido fácil pelo site e entrega pontual. Recomendo para todos!",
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
      <h2 className="services-title">Sabores e opções para todos os gostos</h2>
      <p className="services-description">
        Delivery de açaí tradicional, combos e toppings especiais. Peça online e receba em casa, fresquinho e gelado. Atendimento rápido em Diamantina!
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

  <h3 className="reviews-title">Depoimentos de clientes</h3>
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
          {expanded ? "Ver menos depoimentos" : "Ver mais depoimentos"}
        </button>
      </div>
    </section>
  );
};

export default Services;
