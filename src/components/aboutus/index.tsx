import React from 'react';
import './aboutus.css';
import imagea from "../../assets/aboutus/aboutus.jpg"

const AboutUs: React.FC = () => {
  const aboutUsText = `Dalto Cleaning was born from a passion for clean and organized spaces, with the goal of transforming environments and providing well-being to our clients. We believe that a clean environment is essential for health, productivity, and quality of life, which is why we are dedicated to offering high-quality cleaning services with attention to detail and a commitment to excellence.

Our team consists of experienced and highly trained professionals who use modern products and equipment to ensure impeccable results. We value transparency, trust, and respect in all our relationships, and we strive to build lasting partnerships with our clients. We offer a wide range of cleaning services, from residential and commercial cleaning to post-construction cleaning and specialized services, adapting to the specific needs of each client. Our commitment is to your satisfaction, and we work diligently to exceed your expectations and transform your spaces into welcoming and inspiring environments.`;

  return (
    <div className="whyhireusContainer">
      <h2 className="whyhireusTitle">About Us</h2>
      <div className="whyhireusGrid">
        <div className="whyhireusLeft">
          <img src={imagea} alt="Dalto Cleaning" className="aboutusImage" />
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
