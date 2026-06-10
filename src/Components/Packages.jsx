import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/bundle";
import { Autoplay, Pagination } from "swiper/modules";
import "../Css/Packages.css";
import { FaArrowRight } from "react-icons/fa6";
import { GoClockFill } from "react-icons/go";

const packages = [
  {
    imgLink: "https://assets.codepen.io/3685267/timed-cards-2.jpg",
    name: "Nangano Prefecture",
    country: "Japan",
    length: 7,
    price: "1,50,000",
  },
  {
    imgLink: "https://assets.codepen.io/3685267/timed-cards-4.jpg",
    name: "Yosemite National Park",
    country: "USA",
    length: 6,
    price: "1,30,000",
  },
  {
    imgLink: "https://assets.codepen.io/3685267/timed-cards-5.jpg",
    name: "Los Lances",
    country: "Spain",
    length: 4,
    price: "1,00,000",
  },
  {
    imgLink: "https://assets.codepen.io/3685267/timed-cards-6.jpg",
    name: "Goreme valley",
    country: "Turkey",
    length: 4,
    price: "1,10,000",
  },
  {
    imgLink: "https://assets.codepen.io/3685267/timed-cards-1.jpg",
    name: "Saint Antonien",
    country: "Switzerland",
    length: 5,
    price: "1,60,000",
  },
  {
    imgLink:
      "https://assets.codepen.io/3685267/timed-cards-5.jpg",
    name: "Tawang",
    country: "India",
    length: 2,
    price: "40,000",
  },
  {
    imgLink:
      "https://assets.codepen.io/3685267/timed-cards-5.jpg",
    name: "Mawlynnong",
    country: "India",
    length: 2,
    price: "30,000",
  },
];

const Packages = () => {
  const [bgImage, setBgImage] = useState(
    "https://assets.codepen.io/3685267/timed-cards-2.jpg"
  );

  function handleSlideChange(swiper) {
    const activeIndex = (swiper.realIndex) % packages.length;
    setBgImage(packages[activeIndex].imgLink);
  }

  return (
    <section id="packages" className="packages-section py-5 position-relative overflow-hidden">
      <div
        className="packages-bg"
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>
      <div className="packages-overlay"></div>

      <div className="container mb-5 text-center editorial-header-container position-relative z-index-2">
        <span className="editorial-eyebrow d-block mb-3 text-white-50">CURATED SELECTION</span>
        <h2 className="display-4 fw-bold text-white mb-4">Signature Journeys</h2>
        <p className="mx-auto package-text-light" style={{ maxWidth: '600px' }}>
          Explore our handpicked collection of extraordinary destinations. Each package is crafted to provide an unparalleled travel experience.
        </p>
      </div>

      <div className="container-fluid px-0 position-relative z-index-2">
        <Swiper
          slidesPerView={"auto"}
          spaceBetween={20}
          loop={true}
          speed={2500}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          modules={[Autoplay, Pagination]}
          pagination={{ clickable: true, dynamicBullets: true }}
          onSlideChange={handleSlideChange}
          className="packages-swiper pb-5 px-lg-4"
          breakpoints={{
            768: { spaceBetween: 30 }
          }}
        >
          {packages.map((pkg, index) => (
            <SwiperSlide key={index} className="py-4">
              <div className="package-glass-card d-flex flex-column h-100">
                <div className="package-img-wrapper position-relative overflow-hidden mb-3">
                  <img
                    src={pkg.imgLink}
                    alt={pkg.name}
                    className="package-img w-100 h-100 object-fit-cover"
                    loading="lazy"
                  />
                  <div className="package-length-badge position-absolute bottom-0 start-0 m-2 px-3 py-1 rounded-pill small fw-medium d-flex align-items-center">
                    <GoClockFill className="me-2" /> {pkg.length} Days
                  </div>
                </div>

                <div className="package-details p-3 px-4 pt-2 d-flex flex-column flex-grow-1">
                  <span className="editorial-eyebrow text-accent mb-2 d-block" style={{ fontSize: '0.75rem', letterSpacing: '2px' }}>{pkg.country}</span>
                  <h4 className="fw-bold mb-3 package-title text-white">{pkg.name}</h4>

                  <div className="d-flex justify-content-between align-items-end mt-auto pt-3 border-top border-light border-opacity-10">
                    <div>
                      <span className="text-white-50 small d-block mb-1" style={{ fontSize: '0.8rem' }}>Starting from</span>
                      <span className="package-price fs-5 fw-bold text-white">₹ {pkg.price}</span>
                    </div>
                    <button className="btn btn-outline-light rounded-circle p-0 d-flex align-items-center justify-content-center" style={{ width: '38px', height: '38px' }}>
                      <FaArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Packages;
