import React, { useState } from 'react';
import './Carousel.css';

interface CarouselProps {
  items: React.ReactNode[];
  autoplay?: boolean;
  autoplayInterval?: number;
  showControls?: boolean;
  showIndicators?: boolean;
}

export const Carousel: React.FC<CarouselProps> = ({
  items,
  autoplay = false,
  autoplayInterval = 5000,
  showControls = true,
  showIndicators = true,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  React.useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(next, autoplayInterval);
    return () => clearInterval(interval);
  }, [autoplay, autoplayInterval]);

  return (
    <div className="carousel">
      <div className="carousel__container">
        <div className="carousel__slides">
          {items.map((item, index) => (
            <div
              key={index}
              className={`carousel__slide ${
                index === currentIndex ? 'carousel__slide--active' : ''
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {showControls && (
        <>
          <button
            className="carousel__button carousel__button--prev"
            onClick={prev}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            className="carousel__button carousel__button--next"
            onClick={next}
            aria-label="Next slide"
          >
            ›
          </button>
        </>
      )}

      {showIndicators && (
        <div className="carousel__indicators">
          {items.map((_, index) => (
            <button
              key={index}
              className={`carousel__indicator ${
                index === currentIndex ? 'carousel__indicator--active' : ''
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
