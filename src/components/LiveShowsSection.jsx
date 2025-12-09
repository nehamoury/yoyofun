import React from 'react';

const LiveShowsSection = () => {
    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image Column */}
                    <div className="w-full lg:w-1/2 relative animate-slideInLeft">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                                alt="Live Shows"
                                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                            />
                            {/* Decorative Elements */}
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#ffb400] rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#004080] rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                        </div>
                        {/* Floating Badge */}
                        <div className="absolute top-10 -right-5 md:-right-10 bg-white p-4 rounded-xl shadow-xl animate-bounceIn animation-delay-500">
                            <div className="text-center">
                                <span className="block text-3xl font-bold text-[#ffb400]">3+</span>
                                <span className="text-sm font-bold text-gray-600 uppercase">Daily Shows</span>
                            </div>
                        </div>
                    </div>

                    {/* Content Column */}
                    <div className="w-full lg:w-1/2 animate-slideInRight">
                        <span className="text-[#ffb400] font-bold tracking-wider uppercase mb-2 block">Entertainment</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#004080] mb-6 leading-tight">
                            Live Shows & <br /> Performances
                        </h2>
                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            Immerse yourself in spectacular live entertainment featuring world-class performers, dazzling costumes, and mesmerizing music. From daytime parades to evening musical extravaganzas, the magic never stops at YOYO Fun.
                        </p>

                        <div className="space-y-6 mb-10">
                            <div className="flex items-start">
                                <div className="w-12 h-12 rounded-full bg-[#f9f4e8] flex items-center justify-center text-[#ffb400] font-bold text-xl mr-4 flex-shrink-0">1</div>
                                <div>
                                    <h4 className="text-xl font-bold text-[#004080] mb-2">Magic Parade</h4>
                                    <p className="text-gray-500">Join our characters for a colorful street celebration daily at 2:00 PM.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="w-12 h-12 rounded-full bg-[#f9f4e8] flex items-center justify-center text-[#ffb400] font-bold text-xl mr-4 flex-shrink-0">2</div>
                                <div>
                                    <h4 className="text-xl font-bold text-[#004080] mb-2">Aqua Stunt Show</h4>
                                    <p className="text-gray-500">Witness high-diving daredevils and water acrobatics at the Aqua Theatre.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="w-12 h-12 rounded-full bg-[#f9f4e8] flex items-center justify-center text-[#ffb400] font-bold text-xl mr-4 flex-shrink-0">3</div>
                                <div>
                                    <h4 className="text-xl font-bold text-[#004080] mb-2">Musical Nights</h4>
                                    <p className="text-gray-500">Live bands and DJ performances every weekend at the main stage.</p>
                                </div>
                            </div>
                        </div>

                        <button className="bg-[#ffb400] hover:bg-yellow-500 text-[#004080] font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-lg">
                            View Show Schedule
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LiveShowsSection;
