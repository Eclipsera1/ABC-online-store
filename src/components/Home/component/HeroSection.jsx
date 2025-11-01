import React, { useState } from 'react';
import './../styles/HeroSection.css';
import backgroundImage from './../images/bacgroudImage1.png';

// аоооолдводыаушвоуышу вов овтфвлотл 

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: "Грандиозная распродажа тестового парка!",
      subtitle: "Узнай свою цену!",
      badge: "Осталось всего 10 авто!"
    }
  ];
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };
  return (
    <div className='hero-section' style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className='hero-container'>
        <div className='hero-content'>
          <div className='promotional-badge'>
            {slides[currentSlide].badge}
          </div>
          <h1 className='hero-title'>
          Грандиозная распродажа  <br />
          тестового парка!
          </h1>
          <p className='hero-subtitle'>
            {slides[currentSlide].subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}