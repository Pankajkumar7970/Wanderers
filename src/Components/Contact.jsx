import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import "../Css/Contact.css";
import { useForm, ValidationError } from "@formspree/react";

const Contact = () => {
  const [state, handleSubmit] = useForm("xvgoobqr");

  if (state.succeeded) {
    return (
      <section id="contact" className="py-5 bg-light text-center">
        <div className="container py-5">
          <div className="p-5 bg-white border border-secondary rounded shadow-sm d-inline-block editorial-card">
            <h2 className="text-accent fw-bold mb-3">Thank You!</h2>
            <p className="fs-5 text-dark mb-0">Your message has been sent successfully. We will get back to you soon.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="contact-section py-5">
      <div className="container">
        <div className="text-center mb-5 editorial-header-container">
          <span className="editorial-eyebrow d-block mb-3">GET IN TOUCH</span>
          <h2 className="display-4 fw-bold mb-3 text-dark">We are always here to help you</h2>
          <p className="lead text-secondary mx-auto" style={{ maxWidth: '700px' }}>
            Have questions about our packages or need help planning your next adventure?
            Reach out to us and our travel experts will be delighted to assist you.
          </p>
        </div>

        <div className="row g-5">
          <div className="col-lg-7">
            <div className="editorial-card p-4 p-md-5 rounded h-100">
              <h3 className="fw-bold mb-4 text-dark">Send us a message</h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label fw-bold small text-uppercase">Your Name</label>
                  <input type="text" className="form-control editorial-input" placeholder="Your Name" name="name" required />
                  <ValidationError prefix="Name" field="name" errors={state.errors} />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-bold small text-uppercase">Email Address</label>
                  <input type="email" className="form-control editorial-input" placeholder="Email Address" name="email" required />
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>
                {/* <div className="mb-4">
                  <label className="form-label fw-bold small text-uppercase">Phone Number</label>
                  <input type="tel" className="form-control editorial-input" placeholder="Phone Number" name="mobile" />
                </div> */}
                <div className="mb-4">
                  <label className="form-label fw-bold small text-uppercase">Your Queries</label>
                  <textarea className="form-control editorial-input" rows="3" placeholder="Your Queries" name="message" required></textarea>
                  <ValidationError prefix="Message" field="message" errors={state.errors} />
                </div>
                <button type="submit" className="btn btn-primary btn-lg w-100" disabled={state.submitting}>
                  {state.submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          <div className="col-lg-5 d-flex flex-column gap-4">
            <div className="editorial-card p-4 rounded d-flex align-items-center gap-4">
              <div className="bg-tertiary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px', backgroundColor: 'var(--bg-tertiary)' }}>
                <FaMapMarkerAlt className="fs-3 text-accent" />
              </div>
              <div>
                <h5 className="fw-bold mb-2 text-dark">Head Office</h5>
                <p className="mb-0 text-secondary">
                  Abc Street, #12, Office No.- 14,<br /> Mumbai, Maharashtra
                </p>
              </div>
            </div>

            <div className="editorial-card p-4 rounded d-flex align-items-center gap-4">
              <div className="bg-tertiary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px', backgroundColor: 'var(--bg-tertiary)' }}>
                <FaPhoneAlt className="fs-3 text-accent" />
              </div>
              <div>
                <h5 className="fw-bold mb-2 text-dark">Phone Numbers</h5>
                <p className="mb-0 text-secondary">
                  +91 98338-93838<br />
                  +91 83738-83737
                </p>
              </div>
            </div>

            <div className="editorial-card p-4 rounded d-flex align-items-center gap-4">
              <div className="bg-tertiary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px', backgroundColor: 'var(--bg-tertiary)' }}>
                <FaEnvelope className="fs-3 text-accent" />
              </div>
              <div>
                <h5 className="fw-bold mb-2 text-dark">Email Addresses</h5>
                <p className="mb-0 text-secondary">
                  info@wanderers.com<br />
                  support@wanderers.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
