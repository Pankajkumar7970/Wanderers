import React from "react";
import "../Css/About.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/bundle";
import { Autoplay } from "swiper/modules";
import { FaQuoteLeft } from "react-icons/fa";

const About = () => {
  return (
    <>
      <section id="about" className="about-section py-5 bg-primary overflow-hidden">
        <div className="container py-5 mt-4">
          <div className="row align-items-center">
            <div className="col-lg-6 pe-lg-5 mb-5 mb-lg-0">
              <span className="editorial-eyebrow d-block mb-3 text-accent">WHO WE ARE</span>
              <h2 className="display-4 fw-bold text-dark mb-4">About Wanderers</h2>
              <p className="lead text-secondary mb-4" style={{lineHeight: '1.8'}}>
                Based in Mumbai, Wanderers has been curating exceptional travel experiences since 2000. We believe travel is an art form—a way to connect deeply with the world's most extraordinary destinations.
              </p>
              <p className="text-secondary mb-4" style={{lineHeight: '1.8'}}>
                Whether you seek the serene whispers of a dense forest, the vibrant heartbeat of a cultural metropolis, or the vast silence of snowy peaks, we craft bespoke itineraries that transform your desires into reality. Let us plan your next journey, and we promise it will become the defining memory of your life.
              </p>
              <div className="d-flex align-items-center mt-5">
                <div className="pe-4 border-end border-secondary border-opacity-25">
                  <h3 className="fw-bold text-dark mb-0">20+</h3>
                  <span className="small text-secondary text-uppercase tracking-wider">Years Exp</span>
                </div>
                <div className="ps-4">
                  <h3 className="fw-bold text-dark mb-0">150+</h3>
                  <span className="small text-secondary text-uppercase tracking-wider">Destinations</span>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="about-image-composition position-relative ps-lg-5">
                <img 
                  src="https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg" 
                  alt="Travel landscape" 
                  className="img-fluid rounded-4 shadow-lg position-relative z-index-2 w-75 object-fit-cover" 
                  style={{height: '400px'}}
                />
                <img 
                  src="https://images.pexels.com/photos/3769138/pexels-photo-3769138.jpeg" 
                  alt="Traveler" 
                  className="img-fluid rounded-4 shadow-lg position-absolute w-50 object-fit-cover" 
                  style={{height: '300px', bottom: '-15%', right: '5%', zIndex: 3, border: '12px solid var(--bg-primary)'}} 
                />
                <div className="bg-secondary rounded-circle position-absolute" style={{width: '250px', height: '250px', top: '-10%', right: '10%', zIndex: 1}}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="testimonials-section position-relative overflow-hidden py-5">
        <div className="testimonials-bg"></div>
        <div className="testimonials-overlay"></div>

        <div className="container position-relative z-index-2 py-5">
          <div className="row align-items-center">
            <div className="col-lg-4 mb-5 mb-lg-0">
              <div className="testimonial-light-glass p-5 text-center h-100 d-flex flex-column justify-content-center">
                <h2 className="display-3 fw-bold text-accent mb-3">23,000+</h2>
                <p className="fs-5 mb-0 text-dark fw-medium">Happy customers exploring the world with us.</p>
              </div>
            </div>

            <div className="col-lg-8">
              <Swiper
                slidesPerView={1}
                breakpoints={{
                  768: { slidesPerView: 2, spaceBetween: 30 }
                }}
                modules={[Autoplay]}
                speed={1500}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop={true}
                spaceBetween={20}
                className="testimonials-swiper"
              >
                {[1, 2, 3, 4].map((item, index) => (
                  <SwiperSlide key={index} className="py-3">
                    <div className="testimonial-light-glass p-4 h-100 d-flex flex-column justify-content-between">
                      <div>
                        <FaQuoteLeft className="text-accent mb-3 fs-2 opacity-25" />
                        <p className="review-text text-secondary fst-italic mb-4">
                          "An absolutely incredible experience. The attention to detail and curated itineraries made our trip truly special. Highly recommended!"
                        </p>
                      </div>
                      <div className="d-flex align-items-center mt-auto border-top border-secondary border-opacity-10 pt-3">
                        <div className="profile-pic-container me-3 bg-tertiary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px', backgroundColor: 'var(--bg-tertiary)' }}>
                          <span className="fs-5 text-dark fw-bold">JD</span>
                        </div>
                        <div>
                          <h6 className="mb-0 fw-bold text-dark">John Doe</h6>
                          <p className="mb-0 text-accent small fw-bold text-uppercase tracking-wider" style={{fontSize: '0.75rem'}}>USA</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
