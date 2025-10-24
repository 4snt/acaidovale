import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../../assets/logobranca.png";
import { RequestEstimateButton } from '../estimatebutton';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation(); // Evita que o clique afete a navegação
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-top">
        <div className="navbar-logo">
          <img src={logo} alt="Logo" onClick={() => navigate("/")} />
          <button className="menu-toggle" onClick={toggleMenu}>☰</button>
        </div>
        <div className="navbar-right">
          <span className="phone-number">
            <a href="tel:7813164829">(781) 316 - 4829</a>
          </span>
          <RequestEstimateButton />
        </div>
      </div>
      <div className="navbar-bottom">
        <div className="navbar-links-container">
          <ul className={`navbar-links ${isOpen ? "active" : ""}`}>
            <li><a onClick={() => { navigate("/"); setIsOpen(false); }}>Home</a></li>  
            <li><a onClick={() => { navigate("/commercial"); setIsOpen(false); }}>Commercial</a></li>
            <li><a onClick={() => { navigate("/residential"); setIsOpen(false); }}>Residential</a></li>
            <li><a onClick={() => { navigate("/why-hire-us"); setIsOpen(false); }}>Why Hire Us</a></li>
            <li><a onClick={() => { navigate("/about"); setIsOpen(false); }}>About Us</a></li>
            <li><a onClick={() => { navigate("/cleaning-tips"); setIsOpen(false); }}>Cleaning Tips</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
