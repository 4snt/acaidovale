import React from "react";
import "./ComparisonCards.css";

const ComercialComparisonCards: React.FC = () => {
  return (
    <div className="comparison-container">
      {/* Açaí Tradicional */}
      <div className="card light-clean">
        <h2>Açaí Tradicional</h2>
        <p>O clássico, puro e gelado</p>
        <hr />
        <ul>
          <li>✔ Açaí batido e cremoso</li>
          <li>✔ Tamanhos variados</li>
          <li>✔ Entrega rápida em Diamantina</li>
          <li>✔ Sabor autêntico</li>
        </ul>
        <button className="btn">Peça agora</button>
      </div>

      {/* Açaí com Toppings */}
      <div className="card deep-clean">
        <h2>Açaí com Toppings</h2>
        <p>Monte do seu jeito</p>
        <hr />
        <ul>
          <li>✔ Granola crocante</li>
          <li>✔ Frutas frescas</li>
          <li>✔ Leite condensado</li>
          <li>✔ Paçoca, coco, e muito mais</li>
        </ul>
        <button className="btn">Monte seu pedido</button>
      </div>
    </div>
  );
};

export default ComercialComparisonCards;
