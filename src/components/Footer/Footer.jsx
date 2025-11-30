import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaEnvelope, FaPhone, FaFacebook, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";
import "./Footer.css";
import { Link } from "react-router";


export default function Footer({ theme }) {
  return (
    <footer id="footer" className={`custom-footer ${theme}`}>
      <Container>
        <Row>
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="footer-title">About Orchid Garden</h5>
            <p className="footer-desc">
              Orchid Garden is your go-to platform for discovering and learning about beautiful orchids from around the world. Join our community and explore the magic of orchids.
            </p>
          </Col>
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
               <li><Link to="/">Home</Link></li>
              <li><Link to="/list">Orchids List</Link></li>
              <li><Link to="/about">HighLight</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5 className="footer-title">Contact Us</h5>
            <div className="footer-contact">
              <div>Email: <a href="mailto:support@orchidgarden.com">support@orchidgarden.com</a></div>
              <div>Hotline: <a href="tel:+841900123456">+84 1900 123 456</a></div>
              <div>Address: 123 Flower Street, District 1, Ho Chi Minh City</div>
            </div>
            <div className="footer-social mt-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon"><FaFacebook /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon"><FaInstagram /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon"><FaTwitter /></a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon"><FaGithub /></a>
            </div>
          </Col>
        </Row>
        <hr className="footer-divider" />
        <div className="footer-copyright">
          &copy; 2025 Orchid Garden. Bringing nature's beauty to you.
        </div>
      </Container>
    </footer>
  );
}