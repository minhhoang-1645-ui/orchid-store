import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "./HeroCarousel.css";
import heroImg from '../../assets/1-1.jpg'; // Adjust the path as necessary
import heroImg2 from '../../assets/1-2.jpg'; // Adjust the path as necessary
import heroImg3 from '../../assets/2-1.jpg'; // Adjust the path as necessary

const slides = [
  {
    image: heroImg,
    badge: "TOP TREND",
    title: "2025 Orchid Trend",
    subtitle: "Discover the latest and most beautiful orchids for your home and garden. Join the trend!",
    cta: "Watch Now"
  },
  {
    image: heroImg2,
    badge: "NEW ARRIVAL",
    title: "Exotic Orchid Collection",
    subtitle: "Explore our exclusive collection of rare and exotic orchids from around the world.",
    cta: "Explore Collection"
  },
  {
    image: heroImg3,
    badge: "BEST Orchids",
    title: "Gift a Living Beauty",
    subtitle: "Orchids make the perfect gift for any occasion. Surprise your loved ones today!",
    cta: "Send a Gift"
  }
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="hero-carousel-section position-relative">
      <Swiper
        modules={[Navigation, Autoplay, EffectFade]}
        navigation
        effect="fade"
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        className="hero-swiper"
        onSlideChange={swiper => setActiveIndex(swiper.realIndex)}
        onInit={swiper => setActiveIndex(swiper.realIndex)}
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="hero-slide hero-bg-full d-flex align-items-center"
              style={{
                background: `url(${slide.image}) center center/cover no-repeat`,
                minHeight: '90vh',
                width: '100%',
                padding: 0
              }}
            >
              <div className="container">
                <div className="hero-content-left" style={{ maxWidth: 600, marginLeft: 0 }}>
                  <div style={{ display: activeIndex === idx ? 'block' : 'none' }}>
                    <div className="hero-badge mb-3 animate__animated animate__fadeInDown">{slide.badge}</div>
                    <h1 className="hero-title mb-3 animate__animated animate__fadeInUp">{slide.title}</h1>
                    <p className="hero-subtitle mb-4 animate__animated animate__fadeInUp animate__delay-1s">{slide.subtitle}</p>
                    <a href="#orchids" className="btn btn-lg btn-pink hero-cta animate__animated animate__fadeInUp animate__delay-1s">
                      {slide.cta}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}