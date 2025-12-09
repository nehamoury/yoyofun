import React from 'react';
import parkVideo from '../assets/parkvideo.mp4';
import thunderSlide from '../assets/thounderslider.jpg';
import image1 from '../assets/pic1.jpg';
import image2 from '../assets/pic2.png';
import image3 from '../assets/pic3.jpg';
import image4 from '../assets/pic4.png';
import image5 from '../assets/pic5.jpg';

const FeaturedAttractionsSection = () => {
    const attractions = [
        {
            id: 1,
            title: "Magic Castle",
            category: "Family Fun",
            type: "image",
            src: image1
        },
        {
            id: 2,
            title: "Space Roller",
            category: "Thrill Ride",
            type: "image",
            src: image2
        },
        {
            id: 3,
            title: "Water Splash",
            category: "Water Park",
            type: "image",
            src: image3
        },
        {
            id: 4,
            title: "Ferris Wheel",
            category: "Sightseeing",
            type: "image",
            src: image4
        },
        {
            id: 5,
            title: "Ghost House",
            category: "Scary Ride",
            type: "image",
            src: image5
        },
        {
            id: 6,
            title: "Kids Train",
            category: "Kids Zone",
            type: "image",
            src: image5
        },
        {
            id: 7,
            title: "Park Tour Experience",
            category: "Virtual Tour",
            type: "video",
            src: parkVideo
        },
        {
            id: 8,
            title: "Thunder Slide",
            category: "Extreme Water",
            type: "image",
            src: thunderSlide
        }
    ];

    return (
        <section className="py-20 bg-[#f9f4e8]">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 animate-fadeInUp">
                    <div>
                        <span className="text-[#ffb400] font-bold tracking-wider uppercase">Explore the Fun</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#004080] mt-2">
                            Featured Attractions
                        </h2>
                    </div>
                    <div className="mt-6 md:mt-0">
                        <button className="bg-[#004080] hover:bg-[#ffb400] hover:text-[#004080] text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg">
                            View All Attractions
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {attractions.map((attraction, index) => (
                        <div
                            key={attraction.id}
                            className={`group relative h-96 rounded-2xl overflow-hidden cursor-pointer shadow-xl animate-fadeInUp animation-delay-${index * 100}`}
                        >
                            {/* Media (Image or Video) */}
                            {attraction.type === 'video' ? (
                                <video
                                    src={attraction.src}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                />
                            ) : (
                                <img
                                    src={attraction.src}
                                    alt={attraction.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            )}

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>

                            {/* Border Effect */}
                            <div className="absolute inset-4 border-2 border-white/30 rounded-xl scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500"></div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <span className="inline-block bg-[#ffb400] text-[#004080] text-xs font-bold px-3 py-1 rounded-sm mb-3">
                                    {attraction.category}
                                </span>
                                <h3 className="text-2xl font-bold text-white mb-2">{attraction.title}</h3>
                                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500">
                                    <button className="text-white hover:text-[#ffb400] font-bold text-sm uppercase tracking-wide mt-2">
                                        Read More →
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedAttractionsSection;
