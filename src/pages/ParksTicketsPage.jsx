import React from 'react';

const ParksTicketsPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-4 animate-fadeInDown">Parks & Tickets</h1>
                    <p className="text-xl animate-fadeInUp animation-delay-200">Choose your adventure and book your tickets today!</p>
                </div>
            </div>

            {/* Ticket Options */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Single Day Pass */}
                    <div className="bg-white rounded-xl shadow-lg p-8 hover-lift animate-fadeInUp">
                        <div className="text-center mb-6">
                            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">🎢</span>
                            </div>
                            <h3 className="text-2xl font-bold text-disney-blue mb-2">Single Day Pass</h3>
                            <p className="text-gray-600">Access to all rides for one day</p>
                        </div>
                        <div className="text-center mb-6">
                            <span className="text-4xl font-bold text-disney-blue">₹999</span>
                            <p className="text-sm text-gray-500">per person</p>
                        </div>
                        <ul className="space-y-2 mb-6">
                            <li className="flex items-center text-sm">
                                <span className="text-green-500 mr-2">✓</span> All water slides
                            </li>
                            <li className="flex items-center text-sm">
                                <span className="text-green-500 mr-2">✓</span> Wave pool access
                            </li>
                            <li className="flex items-center text-sm">
                                <span className="text-green-500 mr-2">✓</span> Lazy river
                            </li>
                        </ul>
                        <button className="w-full bg-disney-blue hover:bg-disney-light-blue text-white font-bold py-3 rounded-lg transition-all">
                            Book Now
                        </button>
                    </div>

                    {/* Family Package */}
                    <div className="bg-white rounded-xl shadow-lg p-8 hover-lift animate-fadeInUp animation-delay-200 border-4 border-yellow-400 relative">
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-disney-blue px-4 py-1 rounded-full text-sm font-bold">
                            POPULAR
                        </div>
                        <div className="text-center mb-6">
                            <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">👨‍👩‍👧‍👦</span>
                            </div>
                            <h3 className="text-2xl font-bold text-disney-blue mb-2">Family Package</h3>
                            <p className="text-gray-600">Perfect for families (4 people)</p>
                        </div>
                        <div className="text-center mb-6">
                            <span className="text-4xl font-bold text-disney-blue">₹3,499</span>
                            <p className="text-sm text-gray-500">for 4 people</p>
                        </div>
                        <ul className="space-y-2 mb-6">
                            <li className="flex items-center text-sm">
                                <span className="text-green-500 mr-2">✓</span> All attractions
                            </li>
                            <li className="flex items-center text-sm">
                                <span className="text-green-500 mr-2">✓</span> Free locker
                            </li>
                            <li className="flex items-center text-sm">
                                <span className="text-green-500 mr-2">✓</span> Food voucher ₹500
                            </li>
                            <li className="flex items-center text-sm">
                                <span className="text-green-500 mr-2">✓</span> Priority entry
                            </li>
                        </ul>
                        <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-disney-blue font-bold py-3 rounded-lg transition-all">
                            Book Now
                        </button>
                    </div>

                    {/* Season Pass */}
                    <div className="bg-white rounded-xl shadow-lg p-8 hover-lift animate-fadeInUp animation-delay-400">
                        <div className="text-center mb-6">
                            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">🎫</span>
                            </div>
                            <h3 className="text-2xl font-bold text-disney-blue mb-2">Season Pass</h3>
                            <p className="text-gray-600">Unlimited visits for 6 months</p>
                        </div>
                        <div className="text-center mb-6">
                            <span className="text-4xl font-bold text-disney-blue">₹5,999</span>
                            <p className="text-sm text-gray-500">per person</p>
                        </div>
                        <ul className="space-y-2 mb-6">
                            <li className="flex items-center text-sm">
                                <span className="text-green-500 mr-2">✓</span> Unlimited visits
                            </li>
                            <li className="flex items-center text-sm">
                                <span className="text-green-500 mr-2">✓</span> Skip the line
                            </li>
                            <li className="flex items-center text-sm">
                                <span className="text-green-500 mr-2">✓</span> 20% off food
                            </li>
                            <li className="flex items-center text-sm">
                                <span className="text-green-500 mr-2">✓</span> Free parking
                            </li>
                        </ul>
                        <button className="w-full bg-disney-blue hover:bg-disney-light-blue text-white font-bold py-3 rounded-lg transition-all">
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ParksTicketsPage;
