import React from "react";
import "./ResidentialCards.css";

const ResidentialComparisonCards: React.FC = () => {
  return (
    <div className="comparison-container">
      {/* Combo Família */}
      <div className="card regular-clean">
        <h2>Combo Família</h2>
        <p>Ideal para compartilhar</p>
        <hr />
        <ul>
          <li>✔ Porções grandes</li>
          <li>✔ Vários toppings inclusos</li>
          <li>✔ Preço especial</li>
          <li>✔ Entrega para grupos</li>
        </ul>
        <button className="btn">Peça o combo</button>
      </div>

      {/* Açaí na Tigela */}
      <div className="card deep-clean">
        <h2>Açaí na Tigela</h2>
        <p>Experiência completa</p>
        <hr />
        <ul>
          <li>✔ Açaí cremoso</li>
          <li>✔ Frutas frescas</li>
          <li>✔ Toppings à escolha</li>
          <li>✔ Entrega rápida</li>
        </ul>
        <button className="btn">Monte sua tigela</button>
      </div>

      {/* Delivery Express */}
      <div className="card move-out">
        <h2>Delivery Express</h2>
        <p>Receba em minutos</p>
        <hr />
        <ul>
          <li>✔ Pedido fácil pelo site</li>
          <li>✔ Entrega em toda Diamantina</li>
          <li>✔ Atendimento ágil</li>
          <li>✔ Satisfação garantida</li>
        </ul>
        <button className="btn">Peça delivery</button>
      </div>
    </div>
  );
};

export default ResidentialComparisonCards; 