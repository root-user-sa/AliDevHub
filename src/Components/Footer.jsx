import React from "react";
import { Link } from "react-router-dom";
import Contact from "../Pages/Contact.jsx";
import HireMe from "../Pages/HireMe.jsx";
import "../index.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Logo / About */}
        <div className="footer-section">
           <div className="logo">
        <span>Ali</span>Dev
      </div>
          <p>Simple classic one-page website made with React.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/hire-me">Hire Me</Link></li>
            <li><Link to="/hire-me">About</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <p className="social">Facebook</p>
          <p className="social"  
          onClick={() => 
          window.open("https://www.instagram.com/mr.saquib_ali?igsh=ajF1ZzFrbTBidXIw", "_blank")}>
            Instagram
            </p>
          <p className="social">Twitter</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 MySite | All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;