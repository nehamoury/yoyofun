import React from 'react';

const MagicNightsSection = () => {
    return (
        <section className="relative py-32 bg-fixed bg-cover bg-center overflow-hidden" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1532978087968-3e42b26c7d24?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')" }}>
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-[#004080]/80"></div>

            <div className="relative container mx-auto px-4 text-center">
                <div className="animate-zoomIn">
                    <span className="text-[#ffb400] font-bold tracking-widest uppercase mb-4 block text-lg">Special Events</span>
                    <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                        Magic Nights & <br /> Fireworks
                    </h2>
                    <p className="text-gray-200 text-xl md:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed font-light">
                        Experience the park in a whole new light. Join us every Saturday for our spectacular fireworks display and night-time parade featuring illuminated floats and characters.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <button className="bg-[#ffb400] hover:bg-yellow-500 text-[#004080] font-bold py-4 px-12 rounded-full transition-all transform hover:scale-105 shadow-2xl animate-pulse">
                            Book Night Tickets
                        </button>
                        <button className="bg-transparent border-2 border-white hover:bg-white hover:text-[#004080] text-white font-bold py-4 px-12 rounded-full transition-all transform hover:scale-105 shadow-2xl">
                            View Event Calendar
                        </button>
                    </div>
                </div>
            </div>

            {/* Decorative Wave Top */}
            <div className="absolute top-0 left-0 w-full overflow-hidden leading-none transform rotate-180">
                <svg className="relative block w-[calc(100%+1.3px)] h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
                </svg>
            </div>

            {/* Decorative Wave Bottom */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
                <svg className="relative block w-[calc(100%+1.3px)] h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#f9f4e8"></path>
                </svg>
            </div>
        </section>
    );
};

export default MagicNightsSection;
