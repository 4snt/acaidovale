import React from 'react';
import './aboutus.css';
import imagea from "../../assets/aboutus/aboutus.jpg"

const AboutUs: React.FC = () => {
  const aboutUsText = `O Açaí do Vale nasceu em Diamantina, trazendo o sabor autêntico do açaí para toda a cidade. Nossa missão é oferecer um produto de qualidade, fresquinho e preparado com carinho, valorizando a tradição regional e o atendimento rápido via delivery.

Somos referência em açaí na região, com opções para todos os gostos: tradicional, com toppings, combos família e muito mais. Prezamos pela satisfação dos nossos clientes, buscando sempre inovar e proporcionar a melhor experiência, seja para um lanche rápido ou para reunir a família e amigos. Peça online e descubra o verdadeiro sabor do açaí de Diamantina!`;

  return (
    <div className="whyhireusContainer">
  <h2 className="whyhireusTitle">Sobre o Açaí do Vale</h2>
      <div className="whyhireusGrid">
        <div className="whyhireusLeft">
          <img src={imagea} alt="Açaí do Vale Diamantina" className="aboutusImage" />
        </div>
        <div className="whyhireusRight">
          <div className="formattedText">
            {aboutUsText.split('\n\n').map((paragraph, index) => (
              <p key={index} className="formattedParagraph">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
