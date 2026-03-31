import logo from "../../assets/logo/Sharpsys - Logo - Footer (1).png";
import "./Footer.css";
import { FaTwitter, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT SECTION */}
        <div className="footer-left">
          <div className="footer-logo-container">
            <img src={logo} alt="Sharpsys Logo" className="footer-logo" />
          </div>
          <p>Microsoft Dynamics Partner</p>

          <p className="contact">contact@sharpsys.com</p>
          <p>Chennai, India</p>

          <div className="social-icons">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="https://www.instagram.com/sharpsyssoft/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          </div>
        </div>

        {/* SERVICES */}
        <div className="footer-column">
          <h3>Our Services</h3>
          <ul>
            <li>Enterprise Solutions</li>
            <li>CRM</li>
            <li>Advanced Analytics</li>
            <li>Business Intelligence</li>
            <li>Staff Augmentation</li>
          </ul>
        </div>

        {/* PRODUCTS */}
        <div className="footer-column">
          <h3>Our Products</h3>
          <ul>
            <li>Quotemind</li>
            <li>Drag to Dynamics</li>
            <li>E-Invoicing</li>
            <li>Smartclient</li>
            <li>Sharpchat</li>
          </ul>
        </div>

        {/* COMPANY */}
        <div className="footer-column">
          <h3>Company</h3>
          <ul>
            <li>About Us</li>
            <li>Why Sharpsys</li>
            <li>Careers</li>
            <li>Contact Us</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2025 Sharpsys Software Solutions (P) Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;