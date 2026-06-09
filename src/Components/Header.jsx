import React from "react";
import Navbar from "./Navbar";
import "./Header.css";

const Header = () => {
  return (
    <section className="hero-section" id="home">
      <Navbar />
      <div className="container h-100">
        <div className="row h-100 align-items-center">
          <div className="col-lg-6 hero-text-container pe-lg-5">
            <span className="editorial-eyebrow d-block mb-3">WANDERERS TRAVEL</span>
            <h1 className="hero-title mb-4">
              Discover the Art of Travel.
            </h1>
            <p className="hero-subtitle mb-5">
              Curated experiences for the modern explorer. From hidden gems to iconic landmarks, embark on a journey that redefines luxury.
            </p>
            <a href="#explore" className="btn btn-primary btn-lg editorial-btn">
              Explore Destinations
            </a>
          </div>
          <div className="col-lg-6 d-none d-lg-block h-100 py-5">
            <div className="hero-image-frame h-100 w-100">
              <img src="/taj.jpg" alt="Beautiful Travel Destination" className="hero-image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
