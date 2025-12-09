import React from 'react';
import thunderSlide from '../assets/thounderslider.jpg';
import familySlide from '../assets/water_slide_family.png';
import speedSlide from '../assets/water_slide_speed.png';
import lazyRiver from '../assets/lazy_river.png';
import tornadoSlide from '../assets/tornado_slide.png';
import wavePool from '../assets/wave_pool.png';

const waterSlides = [
    {
        id: 1,
        name: "Thunder Rapids",
        description: "Experience the ultimate thrill ride",
        image: thunderSlide,
        tag: "EXTREME"
    },
    {
        id: 2,
        name: "Family Fun Slide",
        description: "Perfect for all ages",
        image: familySlide,
        tag: "FAMILY FRIENDLY"
    },
    {
        id: 3,
        name: "Speed Racer",
        description: "Race your friends down the fastest slide",
        image: speedSlide,
        tag: "HIGH SPEED"
    },
    {
        id: 4,
        name: "Lazy River",
        description: "Relax and float along",
        image: lazyRiver,
        tag: "RELAXING"
    },
    {
        id: 5,
        name: "Tornado Twist",
        description: "Spin and splash in this exciting ride",
        image: tornadoSlide,
        tag: "THRILLING"
    },
    {
        id: 6,
        name: "Wave Pool",
        description: "Ride the waves like at the beach",
        image: wavePool,
        tag: "POPULAR"
    }
];

const WaterSlidesSection = () => {
    return (
        <section className="py-16  ">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-12 animate-bounceIn">
                    <h2 className="text-4xl md:text-5xl font-bold text-disney-blue mb-4">
                        Water Slides & Attractions
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Dive into adventure with our amazing water slides and attractions
                    </p>
                </div>

                {/* Featured Slide - Large Card */}
                <div className="mb-8 animate-slideInLeft animation-delay-200">
                    <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden group cursor-pointer hover-lift">
                        {/* Background Image */}
                        <img
                            src={waterSlides[0].image}
                            alt={waterSlides[0].name}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>

                        {/* Content Overlay */}
                        <div className="absolute top-6 left-6 z-10">
                            <span className="inline-block bg-yellow-400 text-disney-blue text-xs font-bold px-3 py-1 rounded-full mb-3">
                                {waterSlides[0].tag}
                            </span>
                            <h3 className="text-white text-3xl md:text-4xl font-bold mb-2">
                                {waterSlides[0].name}
                            </h3>
                            <p className="text-white/90 text-lg">
                                {waterSlides[0].description}
                            </p>
                        </div>

                        {/* Bottom Gradient */}
                        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                </div>

                {/* Grid of Slides */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {waterSlides.slice(1).map((slide, index) => (
                        <div
                            key={slide.id}
                            className={`relative h-80 rounded-2xl overflow-hidden group cursor-pointer hover-lift hover-glow animate-slideInRight animation-delay-${(index + 1) * 200 + 200}`}
                        >
                            {/* Background Image */}
                            <img
                                src={slide.image}
                                alt={slide.name}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>

                            {/* Tag */}
                            <div className="absolute top-4 left-4 z-10">
                                <span className="inline-block bg-white/90 text-disney-blue text-xs font-bold px-3 py-1 rounded-full">
                                    {slide.tag}
                                </span>
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                                <h3 className="text-white text-2xl font-bold mb-2 group-hover:translate-y-[-4px] transition-transform">
                                    {slide.name}
                                </h3>
                                <p className="text-white/90 text-sm mb-4">
                                    {slide.description}
                                </p>
                                <button className="text-yellow-400 font-bold text-sm uppercase tracking-wide group-hover:underline transition-all">
                                    Learn More →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12 animate-fadeInUp animation-delay-800">
                    <button className="bg-disney-blue hover:bg-disney-light-blue text-white font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-lg hover:shadow-2xl animate-pulse">
                        View All Attractions
                    </button>
                </div>
            </div>
        </section>
    );
};

export default WaterSlidesSection;
