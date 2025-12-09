import React, { useState, useEffect } from 'react';
import video from '../assets/water.mp4';
import video1 from '../assets/parkvideo.mp4';
import video2 from '../assets/wtaer.mp4';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            title: "Welcome to YOYO Fun",
            subtitle: "Experience the Magic of Wonder",
            bgType: "video",
            bgSrc: video,
            ctaPrimary: "Buy Tickets",
            ctaSecondary: "Explore Park"
        },
        {
            id: 2,
            title: "Thrilling Adventures",
            subtitle: "Unleash Your Inner Daredevil",
            bgType: "video",
            bgSrc: video1,
            ctaPrimary: "View Rides",
            ctaSecondary: "Learn More"
        },
        {
            id: 3,
            title: "Magical Memories",
            subtitle: "Create Moments that Last Forever",
            bgType: "image",
            bgSrc: "https://images.unsplash.com/photo-1513889961551-628c1871217e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
            ctaPrimary: "Plan Visit",
            ctaSecondary: "Special Offers"
        },
        {
            id: 4,
            title: "Splash & Fun",
            subtitle: "Dive into the Coolest Water Park",
            bgType: "video",
            bgSrc: video2,
            ctaPrimary: "Book Now",
            ctaSecondary: "View Gallery"
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [slides.length]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <div className="relative h-[85vh] w-full overflow-hidden bg-gray-900">
            {/* Slides */}
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                >
                    {/* Background */}
                    <div className="absolute inset-0">
                        {slide.bgType === 'video' ? (
                            <video
                                className="w-full h-full object-cover"
                                autoPlay
                                loop
                                muted
                                playsInline
                            >
                                <source src={slide.bgSrc} type="video/mp4" />
                            </video>
                        ) : (
                            <img
                                src={slide.bgSrc}
                                alt={slide.title}
                                className="w-full h-full object-cover"
                            />
                        )}
                        <div className="absolute inset-0 bg-black/40"></div>
                    </div>

                    {/* Content */}
                    <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
                        <span className={`text-[#ffb400] text-xl md:text-2xl font-bold uppercase tracking-widest mb-4 inline-block transform transition-all duration-700 delay-300 ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}>
                            {slide.subtitle}
                        </span>
                        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight transform transition-all duration-700 delay-500 ${index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                            }`}>
                            {slide.title}
                        </h1>
                        <div className={`flex flex-col sm:flex-row gap-4 transform transition-all duration-700 delay-700 ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}>
                            <button className="bg-[#ffb400] hover:bg-yellow-500 text-[#004080] text-lg font-bold px-10 py-4 rounded-full transition-all hover:scale-105 shadow-xl animate-pulse">
                                {slide.ctaPrimary}
                            </button>
                            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-[#004080] text-white text-lg font-bold px-10 py-4 rounded-full transition-all hover:scale-105 shadow-xl">
                                {slide.ctaSecondary}
                            </button>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Arrows */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-[#ffb400] hover:text-[#004080] text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-all z-20 group"
            >
                <ChevronLeft size={24} className="group-hover:scale-110 transition-transform" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-[#ffb400] hover:text-[#004080] text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-all z-20 group"
            >
                <ChevronRight size={24} className="group-hover:scale-110 transition-transform" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-[#ffb400] w-8' : 'bg-white/50 hover:bg-white'
                            }`}
                    />
                ))}
            </div>

            {/* Wave Divider */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
                <svg className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#f9f4e8"></path>
                </svg>
            </div>
        </div>
    );
};

export default HeroCarousel;
