import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
    return (
        <section className="py-20 relative bg-[#004080] overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 2px, transparent 2px)", backgroundSize: "30px 30px" }}></div>

            {/* Animated Circles */}
            <div className="absolute -top-20 -left-20 w-80 h-80 border-4 border-[#ffb400]/20 rounded-full animate-spin-slow"></div>
            <div className="absolute -bottom-20 -right-20 w-96 h-96 border-4 border-[#ffb400]/20 rounded-full animate-spin-slow-reverse"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="text-center md:text-left max-w-2xl">
                        <span className="text-[#ffb400] font-bold tracking-widest uppercase mb-4 block animate-slideInLeft">Don't Miss Out!</span>
                        <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight animate-slideInLeft animation-delay-200">
                            Book Your Tickets <span className="text-[#ffb400]">Today</span>
                        </h2>
                        <p className="text-blue-100 text-xl leading-relaxed animate-slideInLeft animation-delay-400">
                            Skip the queue and get exclusive online discounts. The ultimate adventure awaits you and your family!
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 animate-zoomIn animation-delay-500">
                        <button className="bg-[#ffb400] hover:bg-white text-[#004080] font-bold py-5 px-12 rounded-full transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center group">
                            Book Now
                            <ArrowRight size={24} className="ml-2 group-hover:translate-x-2 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
