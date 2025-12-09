import React from 'react';
import image from '../assets/pic1.jpg';

const InfoStatsSection = () => {
    const stats = [
        { label: "Ticket Reservations", percentage: 85 },
        { label: "Festival Info Requests", percentage: 92 },
        { label: "Group Booking Support", percentage: 89 }
    ];

    return (
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Left Side - Text + Image */}
                    <div className="animate-fadeInUp">
                        <span className="text-xs font-semibold text-orange-500 mb-3 block">● Energy Progress</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                            Everything you need to know before visiting
                        </h2>
                        <p className="text-gray-600 text-sm mb-8 leading-relaxed">
                            We know you've got questions—and we're here with answers! Whether you're planning your visit,
                        </p>

                        {/* Image with Phone Icon */}
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl hover-lift">
                            <div className="h-72 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center">
                                {/* Image Container */}
                                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("' + image + '")' }}></div>
                            </div>

                        </div>
                    </div>

                    {/* Right Side - Progress Bars */}
                    <div className="space-y-8 animate-fadeInUp animation-delay-200">
                        {stats.map((stat, index) => (
                            <div key={index} className="bg-transparent">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-gray-800 font-semibold text-lg">{stat.label}</span>
                                    <span className="text-3xl font-bold text-gray-900">{stat.percentage}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                    <div
                                        className="bg-blue-400 h-full rounded-full transition-all duration-1000 ease-out"
                                        style={{ width: `${stat.percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}

                        {/* Contact Section */}
                        <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                                Have Questions? <span className="text-yellow-500">Call Us</span> 800-001-658
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InfoStatsSection;
