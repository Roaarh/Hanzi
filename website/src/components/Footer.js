import React from "react";
import "../styles/Footer.css";
import logo from "../assets/logo.png";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <img
            src={logo}
            alt="Hànzì Shífǔ logo"
            className="footer-logo"
          />

          <p className="footer-tagline">
            A modern celebration of authentic Chinese artistry.
          </p>
        </div>

        {/* Three footer columns */}
        <div className="footer-columns">
          <div className="footer-column">
            <h3 className="footer-heading">Explore</h3>

            <ul className="footer-links">
              <li>
                <a href="/home">Home</a>
              </li>

              <li>
                <a href="/menu">Menu</a>
              </li>

              <li>
                <a href="/gallery">Gallery</a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Visit</h3>

            <ul className="footer-links">
              <li>
                <a href="/locations">Locations</a>
              </li>

              <li>
                <a href="/reservations">Reservations</a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Contact Us</h3>

            <p>Beirut, Lebanon</p>

            <p>
              <a href="tel:+96170123456" className="footer-phone">
                +961 70 123 456
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <div className="social-icons">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <i className="fab fa-instagram"></i>
          </a>

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <i className="fab fa-facebook-f"></i>
          </a>

          <a
            href="https://www.tiktok.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
          >
            <i className="fab fa-tiktok"></i>
          </a>
        </div>

        <p className="footer-copyright">
          © {currentYear} Hànzì Shífǔ. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;