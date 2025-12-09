import React from 'react';
import { Wifi, Coffee, Baby, Shield, Key, Car, ArrowUpRight } from 'lucide-react';

const FacilitiesSection = () => {
    const facilities = [
        { icon: Wifi, title: "Free Wi-Fi", description: "Stay connected throughout the park with our high-speed internet zones." },
        { icon: Coffee, title: "Themed Dining", description: "Enjoy delicious meals at our various themed restaurants and cafes." },
        { icon: Baby, title: "Baby Care", description: "Private and comfortable areas for nursing and changing your little ones." },
        { icon: Shield, title: "First Aid Stations", description: "Professional medical staff available 24/7 for your safety and peace of mind." },
        { icon: Key, title: "Secure Lockers", description: "Safe storage for your belongings while you enjoy the thrill rides." },
        { icon: Car, title: "Spacious Parking", description: "Ample parking space with convenient shuttle services to the main entrance." }
    ];

    return (
        <section className="py-24 relative overflow-hidden bg-[#f9f4e8]">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 opacity-5 rounded-full border-[60px] border-[#004080]"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 opacity-5 rounded-full border-[40px] border-[#ffb400]"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-20 animate-fadeInUp">
                    <span className="text-[#ffb400] font-bold tracking-widest uppercase text-sm">Comfort & Convenience</span>
                    <h2 className="text-4xl md:text-6xl font-extrabold text-[#004080] mt-3 mb-6">
                        World-Class <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#004080] to-[#0060c0]">Facilities</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                        We've thought of everything so you can focus on having fun. Our park offers top-tier amenities for your comfort.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {facilities.map((facility, index) => (
                        <div
                            key={index}
                            className={`group relative bg-white rounded-3xl p-8 hover:bg-[#004080] transition-all duration-500 ease-out shadow-lg hover:shadow-2xl hover:-translate-y-2 animate-fadeInUp animation-delay-${index * 100}`}
                        >
                            {/* Icon Wrapper */}
                            <div className="mb-8 relative inline-block">
                                <div className="w-16 h-16 rounded-2xl bg-[#f9f4e8] group-hover:bg-[#ffb400] transition-colors duration-500 flex items-center justify-center transform group-hover:rotate-6">
                                    <facility.icon size={32} className="text-[#004080] group-hover:text-white transition-colors duration-500" />
                                </div>
                                <div className="absolute -inset-2 rounded-2xl border border-[#004080]/10 group-hover:border-[#ffb400]/30 transition-colors duration-500"></div>
                            </div>

                            <h3 className="text-2xl font-bold text-[#004080] group-hover:text-white mb-4 transition-colors duration-300">
                                {facility.title}
                            </h3>

                            <p className="text-gray-500 group-hover:text-blue-100 mb-6 leading-relaxed transition-colors duration-300">
                                {facility.description}
                            </p>

                            {/* Arrow Icon */}
                            <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                                <ArrowUpRight className="text-[#ffb400]" size={24} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FacilitiesSection;
