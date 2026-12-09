import { useNavigate } from "react-router-dom";
import "../styles/Home.css";


import main from "../assets/main.jpeg";
import home2 from "../assets/home2.png";
import locationmain from "../assets/locationmain.png";


import ScrollDown from "../components/ScrollDown";
import Navbar from "../components/Navbar";


function Home() {
  const navigate = useNavigate();


  return (
    <main id="hero" className="home">
      <Navbar />


      {/* HERO SECTION */}
      <section
        className="hero"
       style={{ backgroundImage: `url(${main})` }}
      >
        <div className="overlay">
          <div className="hero-content">
            <h1 className="hero-title">Hànzì Shífǔ</h1>


            <p className="hero-subtitle">
              Hànzì Shífǔ is accepting dinner reservations daily.
              Head to our reservations page to reserve ahead online
              or browse our menu.
            </p>


            <div className="hero-buttons">
              <button
                className="btn-reserve"
                onClick={() => navigate("/reservations")}
              >
                Reservations
              </button>
            </div>
          </div>


          <ScrollDown target=".luxury" />
        </div>
      </section>


      {/* LUXURY SECTION */}
      <section id="luxury" className="luxury home-section">
        <div className="section-text luxury-text">
          <span className="section-eyebrow">
            THE ART OF FINE DINING
          </span>


          <h2>
            A Celebration
            <br />
            of Luxury
          </h2>


          <p>
            Hànzì Shífǔ’s menu is a modern interpretation
            of authentic Chinese cuisine, using the finest
            ingredients and expert techniques to create
            timeless yet innovative dishes.
          </p>


          <span className="section-number">01</span>
        </div>


        <div className="section-image luxury-image">
          <img
            src={home2}
            alt="An elegant Chinese fine dining dish"
          />
        </div>
      </section>


      {/* PHILOSOPHY SECTION */}
      <section id="Philosophy" className="philosophy home-section">
        <div className="section-image philosophy-image">
          <img
            src={locationmain}
            alt="The elegant interior of Hànzì Shífǔ restaurant"
          />
        </div>


        <div className="section-text philosophy-text">
          <span className="section-eyebrow">
            OUR PHILOSOPHY
          </span>


          <h2>
            Elegance.
            <br />
            Energy.
            <br />
            Innovation.
          </h2>


          <p>
            Founded in 2013, Hànzì Shífǔ celebrates Chinese
            cuisine through traditional techniques, the finest
            ingredients, and a contemporary flair.
          </p>


          <a
            href="/Hanzi-Shifu-Restaurant/locations"
            className="discover-link"
          >
            Discover our place
            <span className="discover-arrow">→</span>
          </a>


          <span className="section-number">02</span>
        </div>
      </section>
    </main>
  );
}


export default Home;