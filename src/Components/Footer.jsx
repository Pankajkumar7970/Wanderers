/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { LiaCopyright } from "react-icons/lia";
import "../Css/Footer.css";

const Footer = () => {
  return (
    <footer id="footer" className="footer-section pt-5 pb-3">
      <div className="container">
        <div className="row gy-4 mb-5">
          <div className="col-lg-4 col-md-6 follow">
            <h4 className="text-dark fw-bold mb-4">Follow us on</h4>
            <div className="d-flex gap-3">
              <a href="#" className="social-icon d-flex align-items-center justify-content-center text-dark">
                <FaInstagram />
              </a>
              <a href="#" className="social-icon d-flex align-items-center justify-content-center text-dark">
                <FaFacebookF />
              </a>
              <a href="#" className="social-icon d-flex align-items-center justify-content-center text-dark">
                <BsTwitterX />
              </a>
              <a href="#" className="social-icon d-flex align-items-center justify-content-center text-dark">
                <FaYoutube />
              </a>
            </div>
          </div>
          
          <div className="col-lg-4 col-md-6 important-links">
            <h4 className="text-dark fw-bold mb-4">Important Links</h4>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><a href="#" className="footer-link text-secondary text-decoration-none transition-hover-text">Terms and Conditions</a></li>
              <li><a href="#" className="footer-link text-secondary text-decoration-none transition-hover-text">Privacy Policy</a></li>
              <li><a href="#" className="footer-link text-secondary text-decoration-none transition-hover-text">Safety Tips</a></li>
              <li><a href="#" className="footer-link text-secondary text-decoration-none transition-hover-text">News</a></li>
            </ul>
          </div>
          
          <div className="col-lg-4 col-md-12 subscribe">
            <h4 className="text-dark fw-bold mb-4">Subscribe Us!</h4>
            <p className="text-secondary mb-3">
              Enter your email address to keep yourself updated about new
              packages and tourist destinations.
            </p>
            <div className="d-flex gap-2">
              <input type="email" className="form-control editorial-input" placeholder="Email address" />
              <button className="btn btn-primary px-4">Submit</button>
            </div>
          </div>
        </div>
        
        <hr className="border-secondary opacity-25 mb-4" />
        
        <div className="row text-center text-secondary small">
          <div className="col-12">
            <p className="mb-1 d-flex justify-content-center align-items-center gap-1">
              <LiaCopyright /> 2000 Wanderers Pvt. Ltd.
            </p>
            <p className="mb-0">All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
