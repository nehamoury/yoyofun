import React from 'react';

const HelpRulesPage = () => {
    const stats = [
        { label: "Ticket Reservations", percentage: 85, color: "bg-yellow-400" },
        { label: "Festival Info Requests", percentage: 92, color: "bg-yellow-400" },
        { label: "Group Booking Support", percentage: 89, color: "bg-yellow-400" }
    ];

    const faqs = [
        {
            question: "What are the park timings?",
            answer: "The park is open from 10:00 AM to 7:00 PM on weekdays and 9:00 AM to 8:00 PM on weekends."
        },
        {
            question: "Can I bring outside food?",
            answer: "Outside food is not allowed. We have multiple food courts with a variety of options."
        },
        {
            question: "Are there lockers available?",
            answer: "Yes, lockers are available for rent at ₹100 per day near the entrance."
        },
        {
            question: "Is there a height restriction for rides?",
            answer: "Yes, some rides have height restrictions for safety. Please check individual ride requirements."
        }
    ];

    const rules = [
        "Swimwear is mandatory for all water attractions",
        "Children under 12 must be accompanied by an adult",
        "No running near pool areas",
        "Follow lifeguard instructions at all times",
        "No glass containers allowed in the park",
        "Smoking is prohibited except in designated areas"
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl">
                        <span className="text-sm font-semibold text-blue-200 mb-2 block">Energy Progress</span>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeInDown">
                            Everything you need to know before visiting
                        </h1>
                        <p className="text-lg text-blue-100 animate-fadeInUp animation-delay-200">
                            We know you've got questions—and we're here with answers! Whether you're planning your visit,
                        </p>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-gray-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        {/* Left: Image */}
                        <div className="relative animate-fadeInUp">
                            <div className="rounded-2xl overflow-hidden shadow-xl relative">
                                <div className="h-80 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                                    <span className="text-8xl">🎡</span>
                                </div>
                                {/* Phone Icon Overlay */}
                                <div className="absolute bottom-6 right-6 bg-teal-700 w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
                                    <span className="text-3xl">📞</span>
                                </div>
                            </div>
                        </div>

                        {/* Right: Stats */}
                        <div className="space-y-6 animate-fadeInUp animation-delay-200">
                            {stats.map((stat, index) => (
                                <div key={index}>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-gray-700 font-medium">{stat.label}</span>
                                        <span className="text-2xl font-bold text-gray-800">{stat.percentage}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                        <div
                                            className={`${stat.color} h-full rounded-full transition-all duration-1000`}
                                            style={{ width: `${stat.percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Section */}
            <div className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                            Have Questions? <span className="text-yellow-500">Call Us</span> 800-001-658
                        </h2>
                        <p className="text-gray-600">
                            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                        </p>
                    </div>
                </div>
            </div>



            {/* Rules Section */}
            <div className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-disney-blue mb-12">Park Rules & Guidelines</h2>
                    <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
                        {rules.map((rule, index) => (
                            <div key={index} className="flex items-start space-x-3 bg-blue-50 p-4 rounded-lg">
                                <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                                <p className="text-gray-700">{rule}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HelpRulesPage;
