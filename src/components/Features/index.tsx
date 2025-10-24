import React from "react";
import "./Features.css";
import featuresimage from "../../assets/features/featuresimage.jpg"

const features = [
  {
    title: "Açaí autêntico de Diamantina",
    description:
      "Produzido com ingredientes selecionados, direto da região. Sabor e qualidade que conquistam todos!",
  },
  {
    title: "Delivery rápido e fácil",
    description:
      "Peça pelo site e receba em casa, fresquinho e gelado. Atendimento ágil para toda Diamantina.",
  },
  {
    title: "Monte do seu jeito",
    description:
      "Escolha toppings, tamanhos e combos especiais. Experimente o verdadeiro açaí personalizado!",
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
            alt="Açaí do Vale Diamantina"
            className="responsive-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
