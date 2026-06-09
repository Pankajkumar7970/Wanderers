import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg fixed-top custom-navbar">
      <div className="container-fluid px-lg-5">
        <a className="navbar-brand fw-bold text-dark editorial-brand" href="#home">
          WANDERERS
        </a>
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link text-dark nav-hover" href="#home">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark nav-hover" href="#explore">Explore</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark nav-hover" href="#packages">Packages</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark nav-hover" href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark nav-hover" href="#contact">Contact</a>
            </li>
          </ul>
          <form className="d-flex ml-auto" role="search">
            <a href="#packages" className="btn btn-outline-primary rounded-pill px-4">
              Book Now
            </a>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
