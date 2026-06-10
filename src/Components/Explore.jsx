import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/bundle";
import { Autoplay, EffectCube } from "swiper/modules";
import "../Css/Explore.css";

const data = [
  {
    imgLink:
      "https://github.com/ecemgo/mini-samples-great-tricks/assets/13468728/2d165721-fe2e-4cf0-a63e-20bc5bc3f847",
    heading: "Edinburgh",
    text: "Explore the city's majestic castles and fascinating history by joining our guided tour for an unforgettable journey through Scotland's capital.",
  },
  {
    imgLink:
      "https://github.com/ecemgo/mini-samples-great-tricks/assets/13468728/d311d1de-7382-4c03-b083-5f7e88458158",
    heading: "New York",
    text: " Experience the energy and excitement of New York City from Times Square's dazzling lights to the serene beauty of Central Park.",
  },
  {
    imgLink:
      "https://github.com/ecemgo/mini-samples-great-tricks/assets/13468728/be223a30-52d1-4a0b-8d57-2e52f02e2245",
    heading: "Japan",
    text: "Embark on a magical journey through Tokyo by discovering the beauty of the city as cherry blossom trees paint the streets in hues of pink.",
  },
  {
    imgLink:
      "https://github.com/ecemgo/mini-samples-great-tricks/assets/13468728/d311d1de-7382-4c03-b083-5f7e88458158",
    heading: "Florence",
    text: "Discover the fascinating beauty of this historic city by strolling through the rich cultural tapestry that makes Florence a timeless destination.",
  },
];

const Explore = () => {
  return (
    <section id="explore" className="explore-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0 explore-content pe-lg-5">
            <h2 className="display-4 fw-bold mb-4">Let's Travel The World Together!</h2>
            <p className="lead mb-5 text-secondary">
              Our tours are designed to transport you to the heart of the world's
              most captivating destinations, creating memories that will last a
              lifetime. You can uncover the hidden gems, iconic landmarks, and
              unique cultural treasures that make each destination special.
            </p>
            <a href="#packages" className="btn btn-outline-primary btn-lg editorial-btn">
              Explore Packages
            </a>
          </div>
          <div className="col-lg-4 mx-auto" style={{ flex: " 0 0 37.5%", maxWidth: "37.5%" }}>
            <Swiper
              effect={"cube"}
              modules={[EffectCube, Autoplay]}
              className="explore-swiper editorial-cube-shadow"
              autoplay={{ delay: 3000 }}
              cubeEffect={{
                shadow: true,
                slideShadows: true,
                shadowOffset: 20,
                shadowScale: 0.94,
              }}
              speed={2500}
              loop={true}
            >
              {data.map((card, index) => (
                <SwiperSlide key={index} className="explore-slide">
                  <img src={card.imgLink} alt={card.heading} className="explore-img" loading="lazy" />
                  <div className="explore-overlay bg-white rounded shadow-sm">
                    <h3 className="fw-bold mb-2 text-dark">{card.heading}</h3>
                    <p className="small text-secondary mb-0">{card.text}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Explore;
