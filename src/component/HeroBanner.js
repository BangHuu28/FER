import React, { useState, useEffect } from 'react';
import banner1 from '../data/Images/banner1.jpg';
import banner2 from '../data/Images/banner2.jpg';
import banner3 from '../data/Images/banner3.jpg';

const HeroBanner = () => {
    const slides = [
        {
            image: banner1,
            title: "SUMMER SALE UP TO 50%",
            description: "Khám phá bộ sưu tập thời trang mùa hè mới nhất "
        }

    ];

    const [currentSlide, setCurrentSlide] = useState(0);
    return (
        <div
            style={{
                backgroundImage: `url(${slides[currentSlide].image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '450px',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'White',
                transition: 'background-image'
            }}
        >


            {/* Banner Content */}
            <div className="text-center px-3" style={{ zIndex: 2 }}>
                <h1 className="display-4 fw-bold mb-3 text-uppercase drop-shadow">
                    {slides[currentSlide].title}
                </h1>
                <p className="fs-5 mb-4 max-w-600 mx-auto">
                    {slides[currentSlide].description}
                </p>
                <a href="#products" className="btn btn-primary btn-lg px-4 ">
                    Mua Sắm Ngay
                </a>
            </div>

            {/* Slide Indicator Dots */}
            <div

            >
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        style={{
                            width: currentSlide === index ? '28px' : '12px',
                            height: '12px',
                            borderRadius: '6px',
                            border: 'none',
                            backgroundColor: currentSlide === index,
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroBanner;
