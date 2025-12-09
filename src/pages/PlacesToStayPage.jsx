import React from 'react';

const PlacesToStayPage = () => {
    const hotels = [
        {
            id: 1,
            name: "YOYO Fun Resort",
            description: "Luxury resort with waterpark view",
            price: "₹8,999",
            rating: "4.8",
            amenities: ["Free WiFi", "Pool", "Breakfast", "Spa"]
        },
        {
            id: 2,
            name: "Splash Villa",
            description: "Family-friendly accommodation",
            price: "₹6,499",
            rating: "4.6",
            amenities: ["Free WiFi", "Kitchen", "Parking", "AC"]
        },
        {
            id: 3,
            name: "Wave Hotel",
            description: "Budget-friendly stay near park",
            price: "₹3,999",
            rating: "4.3",
            amenities: ["Free WiFi", "Breakfast", "Parking"]
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero */}
            <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-4 animate-fadeInDown">Places to Stay</h1>
                    <p className="text-xl animate-fadeInUp animation-delay-200">Find the perfect accommodation for your visit</p>
                </div>
            </div>

            {/* Hotels Grid */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {hotels.map((hotel, index) => (
                        <div key={hotel.id} className={`bg-white rounded-xl shadow-lg overflow-hidden hover-lift animate-fadeInUp animation-delay-${index * 200}`}>
                            <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                                <span className="text-6xl">🏨</span>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-xl font-bold text-disney-blue">{hotel.name}</h3>
                                    <div className="flex items-center">
                                        <span className="text-yellow-400 mr-1">⭐</span>
                                        <span className="font-bold">{hotel.rating}</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 mb-4">{hotel.description}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {hotel.amenities.map((amenity, i) => (
                                        <span key={i} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                                            {amenity}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-2xl font-bold text-disney-blue">{hotel.price}</span>
                                        <p className="text-xs text-gray-500">per night</p>
                                    </div>
                                    <button className="bg-disney-blue hover:bg-disney-light-blue text-white font-bold py-2 px-6 rounded-lg transition-all">
                                        Book
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PlacesToStayPage;
