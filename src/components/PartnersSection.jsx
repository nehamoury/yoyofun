import React from 'react';

const PartnersSection = () => {
    // Placeholder logos using text for now, but styled to look like logos
    const partners = [
        "Coca Cola", "Samsung", "Visa", "Emirates", "Canon", "Nestle"
    ];

    return (
        <section className="py-12 bg-white border-t border-gray-100">
            <div className="container mx-auto px-4">
                <p className="text-center text-gray-400 uppercase tracking-widest text-sm font-bold mb-8">Our Official Partners</p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {partners.map((partner, index) => (
                        <div key={index} className="text-2xl font-bold text-gray-400 hover:text-[#004080] transition-colors cursor-pointer">
                            {partner}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PartnersSection;
