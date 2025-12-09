import React from 'react';
import video from '../assets/parkvideo.mp4';
import waterSlide from '../assets/water_slide_thunder.png';
import wavePool from '../assets/wave_pool.png';
import lazyRiver from '../assets/lazy_river.png';

const ThingsToDoPage = () => {
    const activities = [
        {
            id: 1,
            title: "Thunder Bolt Slide",
            description: "Experience the ultimate adrenaline rush on our fastest water slide",
            image: waterSlide,
            featured: true
        },
        {
            id: 2,
            title: "Wave Pool Adventure",
            description: "Ride the waves in our massive wave pool",
            image: wavePool
        },
        {
            id: 3,
            title: "Lazy River Relaxation",
            description: "Float peacefully along our scenic lazy river",
            image: lazyRiver
        },
        {
            id: 4,
            title: "Kids Splash Zone",
            description: "Safe and fun water play area for children",
            image: waterSlide
        },
        {
            id: 5,
            title: "Food Court Delights",
            description: "Delicious meals and refreshing drinks",
            image: wavePool
        },
        {
            id: 6,
            title: "Private Cabanas",
            description: "Luxury relaxation spots for your family",
            image: lazyRiver
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero with Video Background */}
            <div className="relative text-white py-32 md:py-40 overflow-hidden">
                {/* Video Background */}
                <div className="absolute inset-0 w-full h-full">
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
                    <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                </div>

                <div className="relative container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-4 animate-fadeInDown">Things to Do</h1>
                    <p className="text-xl animate-fadeInUp animation-delay-200">Endless fun and excitement awaits!</p>
                </div>
            </div>

            {/* Activities Section */}
            <section className="py-16 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-12 animate-fadeInUp">
                        Explore Our Attractions
                    </h2>

                    {/* Activities Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {activities.map((activity, index) => (
                            <div
                                key={activity.id}
                                className={`group relative overflow-hidden rounded-2xl shadow-xl hover-lift transition-all duration-300 animate-fadeInUp animation-delay-${index * 100} ${activity.featured ? 'md:col-span-2 md:row-span-2' : ''
                                    }`}
                            >
                                {/* Image */}
                                <div className={`relative ${activity.featured ? 'h-96' : 'h-64'} overflow-hidden`}>
                                    <img
                                        src={activity.image}
                                        alt={activity.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                                </div>

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className={`font-bold mb-2 ${activity.featured ? 'text-3xl' : 'text-xl'}`}>
                                        {activity.title}
                                    </h3>
                                    <p className={`text-gray-200 ${activity.featured ? 'text-base' : 'text-sm'}`}>
                                        {activity.description}
                                    </p>

                                    {activity.featured && (
                                        <button className="mt-4 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-6 py-2 rounded-lg transition-all hover:scale-105">
                                            Learn More
                                        </button>
                                    )}
                                </div>

                                {/* Featured Badge */}
                                {activity.featured && (
                                    <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 font-bold px-4 py-2 rounded-full text-sm">
                                        Featured
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ThingsToDoPage;
