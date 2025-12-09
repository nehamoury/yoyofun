import React from 'react';
import video from '../assets/water.mp4';
const Hero = () => {
    return (
        <div className="relative  text-white ">
            {/* Background Image / Gradient Placeholder - In a real app, this would be a high-res image */}
            {/* Video Background */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
                <video
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                >
                    <source src={video} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                {/* Dark Overlay for text readability */}
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            </div>

            {/* Decorative Circles (representing magical sparkles) */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
            <div className="absolute top-10 right-10 w-32 h-32 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>

            <div className="relative container mx-auto px-4 py-32 md:py-48 flex flex-col items-center text-center">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight tracking-tight text-shadow-lg animate-fadeInDown text-yellow-400">
                    The Magic is Calling
                </h1>
                <p className="text-xl md:text-2xl mb-8 max-w-2xl text-gray-100 text-shadow-md animate-fadeInUp animation-delay-200">
                    Discover enchanting experiences, thrilling adventures, and memories that last a lifetime at Walt YOYO Fun World.
                </p>

                <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 animate-fadeInUp animation-delay-400">
                    <button className="bg-disney-gold hover:bg-yellow-500 text-disney-blue font-bold py-3 px-8 rounded-full transition-all transform hover:scale-110 hover:shadow-2xl shadow-lg hover-glow">
                        Explore YOYO Fun
                    </button>
                    <button className="bg-transparent border-2 border-white hover:bg-white hover:text-disney-blue text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg hover:shadow-2xl transform hover:scale-105">
                        View Ticket Prices
                    </button>
                </div>
            </div>

            {/* Booking Widget Placeholder - Bottom Interaction */}
            <div className="absolute -bottom-10 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent"></div>
        </div>
    );
};

export default Hero;
