import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";
import logo from "../assets/logo.png";


function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };


    window.addEventListener("scroll", handleScroll);


    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };


  return (
    <header
      className={`navbar ${isScrolled ? "scrolled" : ""} ${
        isMobileMenuOpen ? "mobile-menu-open" : ""
      }`}
    >
      <nav className="navbar-container" aria-label="Main navigation">
        <div className="navbar-logo">
          <Link to="/" aria-label="Hànzì Shífǔ home">
            <img src={logo} alt="Hànzì Shífǔ logo" />
          </Link>
        </div>


        <ul className="navbar-links">
          <li>
            <Link to="/">Home</Link>
          </li>


          <li>
            <Link to="/menu">Menu</Link>
          </li>


          <li>
            <Link to="/gallery">Gallery</Link>
          </li>


          <li>
            <Link to="/locations">Locations</Link>
          </li>


          <li>
            <Link to="/reservations" className="navbar-reservations">
              Reservations
            </Link>
          </li>
        </ul>


        <button
          type="button"
          className="navbar-mobile-toggle"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </nav>


      <div
        id="mobile-navigation"
        className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}
      >
        <ul className="mobile-menu-links">
          <li>
            <Link to="/" onClick={closeMobileMenu}>
              Home
            </Link>
          </li>


          <li>
            <Link to="/menu" onClick={closeMobileMenu}>
              Menu
            </Link>
          </li>


          <li>
            <Link to="/gallery" onClick={closeMobileMenu}>
              Gallery
            </Link>
          </li>


          <li>
            <Link to="/locations" onClick={closeMobileMenu}>
              Locations
            </Link>
          </li>


          <li>
            <Link
              to="/reservations"
              className="mobile-menu-reservations"
              onClick={closeMobileMenu}
            >
              Reservations
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}


export default Navbar;