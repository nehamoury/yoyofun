import React from 'react';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import image from '../assets/pic2.png'
import image2 from '../assets/pic3.jpg'
import image3 from '../assets/pic5.jpg'

const AboutParkSection = () => {
    return (
        <section className="py-20 bg-[#f9f4e8] relative overflow-hidden">
            {/* Decorative Background Element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffb400] opacity-5 rounded-full filter blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Left Side - Image Grid */}
                    <div className="w-full lg:w-1/2 animate-slideInLeft">
                        <div className="grid grid-cols-2 gap-4 relative">
                            <div className="col-span-2 relative group overflow-hidden rounded-2xl shadow-xl">
                                <img
                                    src={image}
                                    alt="Park Overview"
                                    className="w-full h-64 md:h-80 object-cover transform transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                <div className="absolute bottom-4 left-4 right-4">
                                    <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl flex items-center justify-between">
                                        <div>
                                            <span className="block text-2xl font-bold text-[#004080]">20+</span>
                                            <span className="text-xs font-bold uppercase tracking-wider text-gray-600">Years Experience</span>
                                        </div>
                                        <div className="w-10 h-10 bg-[#ffb400] rounded-full flex items-center justify-center text-[#004080]">
                                            <ArrowRight size={20} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="relative group overflow-hidden rounded-2xl shadow-xl">
                                <img
                                    src={image2}
                                    alt="Attraction"
                                    className="w-full h-40 md:h-52 object-cover transform transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="relative group overflow-hidden rounded-2xl shadow-xl">
                                <img
                                    src={image3}
                                    alt="Fun Times"
                                    className="w-full h-40 md:h-52 object-cover transform transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>

                            {/* Decorative element behind grid */}
                            <div className="absolute -z-10 bottom-0 right-0 w-full h-full border-2 border-[#ffb400] rounded-3xl transform translate-x-4 translate-y-4"></div>
                        </div>
                    </div>

                    {/* Right Side - Content */}
                    <div className="w-full lg:w-1/2 animate-slideInRight">
                        <span className="text-[#ffb400] font-bold tracking-wider uppercase mb-2 block">About Our Theme Park</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#004080] mb-6 leading-tight">
                            Welcome to the World of <br /> Endless Fun & Magic
                        </h2>
                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            YOYO Fun is more than just a theme park; it's a magical destination where dreams come true. With over 20 years of creating happiness, we offer world-class rides, mesmerizing shows, and unforgettable experiences for the whole family.
                        </p>

                        {/* Contact Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="flex items-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-[#f9f4e8] rounded-full flex items-center justify-center text-[#ffb400] mr-4">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <span className="block text-sm text-gray-500">Call Us 24/7</span>
                                    <span className="font-bold text-[#004080]">+123 456 7890</span>
                                </div>
                            </div>
                            <div className="flex items-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-[#f9f4e8] rounded-full flex items-center justify-center text-[#ffb400] mr-4">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <span className="block text-sm text-gray-500">Email Us</span>
                                    <span className="font-bold text-[#004080]">info@yoyofun.com</span>
                                </div>
                            </div>
                        </div>

                        {/* Features List */}
                        <ul className="mb-10 space-y-4">
                            {['Certified Safety Standards', 'Best Price Guarantee', 'Dedicated Support Team'].map((item, index) => (
                                <li key={index} className="flex items-center text-[#004080] font-medium">
                                    <span className="w-6 h-6 rounded-full bg-[#ffb400] flex items-center justify-center text-white mr-3 text-sm">✓</span>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="bg-[#004080] hover:bg-[#ffb400] hover:text-[#004080] text-white font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-lg">
                            More About Us
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutParkSection;
