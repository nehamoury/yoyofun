import React from 'react';

const ExperiencesSection = () => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-disney-blue mb-2 animate-fadeInDown">Can't-Miss Experiences</h2>
                <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto animate-fadeInUp animation-delay-200">
                    Explore new attractions, entertainment and so much more.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Large Card 1 */}
                    <div className="relative h-96 rounded-2xl overflow-hidden group cursor-pointer animate-fadeInUp animation-delay-400 hover-lift">
                        <div className="absolute inset-0 bg-blue-800 group-hover:bg-blue-700 transition-colors"></div>
                        {/* Decorative element instead of image */}
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>

                        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="text-white text-2xl font-bold mb-2">TRON Lightcycle / Run</h3>
                            <p className="text-white/90 text-sm mb-4">Speed across a world with no horizons in a high-stakes race.</p>
                            <span className="text-yellow-400 font-bold uppercase text-sm group-hover:underline">Learn More</span>
                        </div>
                    </div>

                    {/* Large Card 2 */}
                    <div className="relative h-96 rounded-2xl overflow-hidden group cursor-pointer animate-fadeInUp animation-delay-600 hover-lift">
                        <div className="absolute inset-0 bg-purple-800 group-hover:bg-purple-700 transition-colors"></div>
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>

                        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="text-white text-2xl font-bold mb-2">Happily Ever After</h3>
                            <p className="text-white/90 text-sm mb-4">Prepare to be dazzled by this nighttime spectacular at Magic Kingdom park.</p>
                            <span className="text-yellow-400 font-bold uppercase text-sm group-hover:underline">View Showtimes</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExperiencesSection;
