import React from 'react';

const offers = [
    {
        id: 1,
        title: "Save up to 30% on Rooms",
        description: "Stay in the magic with this special offer at select Disney Resort hotels most nights.",
        tag: "SPECIAL OFFER",
        color: "bg-blue-600",
        price: "₹4,999",
        originalPrice: "₹7,142",
        savings: "Save 30%"
    },
    {
        id: 2,
        title: "4-Day, 4-Park Magic Ticket",
        description: "Experience 4 days of magic at 4 theme parks from $99 per day, plus tax.",
        tag: "TICKET OFFER",
        color: "bg-purple-600",
        price: "₹7,920",
        originalPrice: "₹9,900",
        savings: "₹1,980 OFF"
    },
    {
        id: 3,
        title: "Dining Card Promo",
        description: "Get a dining card worth up to $750 when you book a non-discounted 5-night, 4-day package.",
        tag: "DINING PACKAGE",
        color: "bg-green-600",
        price: "₹15,000",
        originalPrice: "₹20,000",
        savings: "₹5,000 OFF"
    }
];

const OffersSection = () => {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-disney-blue mb-10">Special Offers & Deals</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {offers.map((offer, index) => (
                        <div
                            key={offer.id}
                            className={`bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover-lift hover-glow animate-fadeInUp animation-delay-${index * 200 + 200}`}
                        >
                            {/* Image Placeholder */}
                            <div className={`h-48 w-full ${offer.color} flex items-center justify-center text-white transition-transform duration-300 hover:scale-110`}>
                                <span className="text-4xl font-bold opacity-30">IMAGE</span>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="inline-block bg-gray-100 text-gray-800 text-xs font-bold px-2 py-1 rounded">
                                        {offer.tag}
                                    </span>
                                    <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
                                        {offer.savings}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-disney-blue mb-2">{offer.title}</h3>
                                <p className="text-gray-600 mb-4 text-sm">{offer.description}</p>

                                {/* Price Section */}
                                <div className="mb-4 pb-4 border-b border-gray-200">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-bold text-disney-blue">{offer.price}</span>
                                        <span className="text-lg text-gray-400 line-through">{offer.originalPrice}</span>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">per person/night</p>
                                </div>

                                <button className="w-full bg-disney-blue hover:bg-disney-light-blue text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 shadow-md hover:shadow-lg">
                                    Book Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a href="#" className="font-semibold text-disney-blue hover:text-disney-lightBlue underline">
                        View All Offers
                    </a>
                </div>
            </div>
        </section>
    );
};

export default OffersSection;
