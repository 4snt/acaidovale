import "./whyhireusfeatures.css"; // Importa o CSS
import topWhyHireUs from "../../assets/logo.png";

const WhyHireUs: React.FC = () => {
  const formatText = (text: string) => {
    const paragraphs = text.split("\n\n");
    return paragraphs.map((paragraph, index) => {
      if (paragraph.startsWith("- ")) {
        const listItems = paragraph.split("\n- ").filter(Boolean);
        return (
          <ul key={index} className="formattedList">
            {listItems.map((item, i) => (
              <li key={i} className="formattedListItem">
                {item}
              </li>
            ))}
          </ul>
        );
      }
      return (
        <p key={index} className="formattedParagraph">
          {paragraph}
        </p>
      );
    });
  };

  const contentText = `Por que escolher o Açaí do Vale?

- Sabor autêntico de Diamantina
- Delivery rápido e eficiente
- Ingredientes selecionados e frescos
- Opções para todos os gostos: tradicional, toppings, combos
- Atendimento cordial e personalizado

Ao pedir conosco, você garante qualidade, tradição e praticidade. Experimente o melhor açaí da cidade e descubra por que somos referência em Diamantina!`;

  return (
    <div className="whyhireusContainer">
      <div className="whyhireusGrid">
        <div className="whyhireusLeft">
          <div className="whyhireusCards">
            <div className="whyhireusCard">
              <h3>Sabor de Diamantina</h3>
              <p>Açaí autêntico, feito para você</p>
            </div>
            <div className="whyhireusCard">
              <h3>Delivery Ágil</h3>
              <p>Receba em casa, fresquinho e gelado</p>
            </div>
            <div className="whyhireusCard">
              <h3>Personalização</h3>
              <p>Monte seu pedido como quiser</p>
            </div>
            <div className="whyhireusCard">
              <h3>Atendimento Especial</h3>
              <p>Equipe cordial e pronta para ajudar</p>
            </div>
          </div>
        </div>

        <div className="whyhireusRight">
          <img src={topWhyHireUs} alt="Imagem" className="whyhireusImage" />
          <div className="formattedText">{formatText(contentText)}</div>
        </div>
      </div>
    </div>
  );
};

export default WhyHireUs;
