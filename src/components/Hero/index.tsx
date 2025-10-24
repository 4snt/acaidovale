import React, { useState, useEffect } from 'react';
import './Hero.css';
import bannerImage1 from '../../assets/bannerimage1.jpg';
import bannerImage2 from '../../assets/bannerimage2.jpg';
import bannerImage3 from '../../assets/bannerimage3.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { QuoteForm } from '../QuoteForm';

interface HeroProps {
  variant: 'Default' | 'Variant2' | 'Variant3';
  isDesktop?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ variant, isDesktop }) => {
  const [currentSlide, setCurrentSlide] = useState<1 | 2 | 3>(1);
  const images = [bannerImage1, bannerImage2, bannerImage3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev % 3) + 1 as 1 | 2 | 3);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const slideTexts = {
    title: "Professional Cleaning\nYou Can Trust",
    subtitle: "Making your space spotless, one room at a time"
  };

  return (
    <div className={`hero ${variant}`}>
      {isDesktop && (
        <div className="form-overlay">
          <QuoteForm />
        </div>
      )}
      
      <div className="social-media-container">
        <a href="https://www.facebook.com/profile.php?id=61571827570447" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faFacebook} />
        </a>
        <a href="https://www.instagram.com/daltocleaning/" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faInstagram} />
        </a>
        <a href="https://wa.me/19782235773" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faWhatsapp} />
        </a>
      </div>

      <div className="rectangle6" />
      
      <div className="content-container">
        <div className="text-container">
          <h1 className="title">
            {slideTexts.title.split('\n').map((line, index) => (
              <span key={index} className={index === 1 ? 'title-second-line' : ''}>
                {line}
                <br />
              </span>
            ))}
          </h1>
          <p className="subtitle" style={{ color: '#48C6E0' }}>{slideTexts.subtitle}</p>
        </div>
      </div>

      <div className="image-container">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Banner ${index + 1}`}
            className={`hero-image ${currentSlide === index + 1 ? 'active' : ''}`}
            style={{ 
              position: 'absolute',
              zIndex: -1,
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'opacity 1s ease-in-out'
            }}
          />
        ))}
      </div>

      <div className="hero-indicators">
        {[1, 2, 3].map((slide) => (
          <div
            key={slide}
            className={`indicator ${currentSlide === slide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(slide as 1 | 2 | 3)}
          />
        ))}
      </div>
    </div>
  );
}; 