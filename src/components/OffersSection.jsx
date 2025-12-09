import React from 'react';

const offers = [
    {
        id: 1,
        title: "Save up to 30% on Rooms",
        description: "Stay in the magic with this special offer at select Disney Resort hotels most nights.",
        tag: "SPECIAL OFFER",
        color: "bg-blue-600"
    },
    {
        id: 2,
        title: "4-Day, 4-Park Magic Ticket",
        description: "Experience 4 days of magic at 4 theme parks from $99 per day, plus tax.",
        tag: "TICKET OFFER",
        color: "bg-purple-600"
    },
    {
        id: 3,
        title: "Dining Card Promo",
        description: "Get a dining card worth up to $750 when you book a non-discounted 5-night, 4-day package.",
        tag: "DINING PACKAGE",
        color: "bg-green-600"
    }
];

const OffersSection = () => {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-disney-blue mb-10">Special Offers & Deals</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {offers.map((offer) => (
                        <div key={offer.id} className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:-translate-y-2 hover:shadow-2xl border border-gray-100">
                            {/* Image Placeholder */}
                            <div className={`h-48 w-full ${offer.color} flex items-center justify-center text-white`}>
                                <span className="text-4xl font-bold opacity-30">IMAGE</span>
                            </div>

                            <div className="p-6">
                                <span className="inline-block bg-gray-100 text-gray-800 text-xs font-bold px-2 py-1 rounded mb-3">
                                    {offer.tag}
                                </span>
                                <h3 className="text-xl font-bold text-disney-blue mb-2">{offer.title}</h3>
                                <p className="text-gray-600 mb-6 text-sm">{offer.description}</p>
                                <button className="text-disney-lightBlue font-bold hover:underline uppercase text-sm tracking-wide">
                                    Check Availability &gt;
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
