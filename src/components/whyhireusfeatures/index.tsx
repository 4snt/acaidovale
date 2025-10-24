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

  const contentText = `Hiring a professional cleaning company like ours means investing in a healthier and more productive environment. Our highly trained and experienced team uses cutting-edge products and techniques to ensure a deep and efficient clean, exceeding our clients' expectations. Furthermore, we offer flexible scheduling and personalized services tailored to your specific needs, whether for your home or business.

By choosing our services, you'll have more free time to dedicate to the activities that truly matter, without worrying about cleaning. Our commitment is to your satisfaction and well-being, providing a clean, organized, and worry-free environment. Trust in our experience and professionalism to take care of your space, ensuring an impeccable and pleasant environment for you, your family, or your employees.`;

  return (
    <div className="whyhireusContainer">
      <div className="whyhireusGrid">
        <div className="whyhireusLeft">
          <div className="whyhireusCards">
            <div className="whyhireusCard">
              <h3>Qualified Professionals</h3>
              <p>Our team is highly trained and experienced</p>
            </div>
            <div className="whyhireusCard">
              <h3>Quality Products</h3>
              <p>We use state-of-the-art cleaning products</p>
            </div>
            <div className="whyhireusCard">
              <h3>Flexibility</h3>
              <p>Flexible scheduling according to your needs</p>
            </div>
            <div className="whyhireusCard">
              <h3>Satisfaction Guaranteed</h3>
              <p>Committed to your complete satisfaction</p>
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
