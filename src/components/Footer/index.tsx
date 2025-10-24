import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import './Footer.css';
import logo from '../../assets/logobranca.png';

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1: Logo and description */}
        <div className="footer-column">
          <div className="footer-logo" onClick={() => navigate('/') }>
            <img src={logo} alt="Açaí do Vale Logo" />
          </div>
          <p className="footer-description">
            Delivery de açaí fresquinho e natural. Peça e receba rapidinho!
          </p>
        </div>

        {/* Column 2: Navigation links */}
        <div className="footer-column">
          <h3 className="footer-title">Site Map</h3>
          <ul className="footer-links">
            <li><a onClick={() => navigate('/')}>Home</a></li>
            <li><a onClick={() => navigate('/about')}>About</a></li>
            <li><a onClick={() => navigate('/commercial')}>Commercial</a></li>
            <li><a onClick={() => navigate('/residential')}>Residential</a></li>
            <li><a onClick={() => navigate('/why-hire-us')}>Why Hire Us</a></li>
            <li><a onClick={() => navigate('/cleaning-tips')}>Cleaning Tips</a></li>
          </ul>
        </div>

        {/* Column 3: Newsletter and social media */}
        <div className="footer-column">
          <h3 className="footer-title">Newsletter</h3>
          <form className="footer-newsletter" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Enter your email"
              required
            />
            <button type="submit">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>
          <div className="footer-social">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FontAwesomeIcon icon={faFacebook} />
            </a>
            <a href="tel:+5511999999999" aria-label="Phone">
              <FontAwesomeIcon icon={faPhone} />
            </a>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FontAwesomeIcon icon={faWhatsapp} />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copyright">
          © {currentYear} Açaí do Vale. Todos os direitos reservados.
        </p>
        <div className="footer-policy">
          <a onClick={() => navigate('/privacy')}>Política de Privacidade</a>
          <span className="footer-cookie-settings">Configurações de Cookies</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 