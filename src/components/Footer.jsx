import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-[#004080] text-white pt-20 pb-10 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#ffb400] via-[#ffb400] to-[#ffb400]"></div>

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Column 1: About */}
                    <div className="space-y-6">
                        <Link to="/" className="text-3xl font-extrabold tracking-tight block mb-4">
                            <span className="text-white">YOYO</span>
                            <span className="text-[#ffb400]">FUN</span>
                        </Link>
                        <p className="text-gray-300 leading-relaxed">
                            Welcome to YOYO Fun, where magic meets adventure! Experience world-class rides, spectacular shows, and memories that last a lifetime.
                        </p>
                        <div className="flex space-x-4">
                            {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                                <a key={index} href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#ffb400] hover:text-[#004080] transition-all transform hover:scale-110">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 text-[#ffb400]">Quick Links</h4>
                        <ul className="space-y-4">
                            {['About Us', 'Our Rides', 'Best Packages', 'Contact Us', 'Latest Blog'].map((item) => (
                                <li key={item}>
                                    <Link to="#" className="text-gray-300 hover:text-[#ffb400] transition-colors flex items-center group">
                                        <ArrowRight size={16} className="mr-2 transform group-hover:translate-x-1 transition-transform" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Support */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 text-[#ffb400]">Support</h4>
                        <ul className="space-y-4">
                            {['FAQ', 'Terms & Conditions', 'Privacy Policy', 'Report Issue', 'Help Center'].map((item) => (
                                <li key={item}>
                                    <Link to="#" className="text-gray-300 hover:text-[#ffb400] transition-colors flex items-center group">
                                        <ArrowRight size={16} className="mr-2 transform group-hover:translate-x-1 transition-transform" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 text-[#ffb400]">Get in Touch</h4>
                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 mr-4 text-[#ffb400]">
                                    <MapPin size={20} />
                                </div>
                                <p className="text-gray-300">123 Magic Avenue, Fun City, FC 12345, United States</p>
                            </div>
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 mr-4 text-[#ffb400]">
                                    <Phone size={20} />
                                </div>
                                <p className="text-gray-300">+1 234 567 8900</p>
                            </div>
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 mr-4 text-[#ffb400]">
                                    <Mail size={20} />
                                </div>
                                <p className="text-gray-300">info@yoyofun.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div className="border-t border-white/10 pt-16 pb-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-12">
                        <div>
                            <h3 className="text-3xl font-bold mb-2">Subscribe To Our Newsletter</h3>
                            <p className="text-gray-300">Stay updated with our latest news and special offers.</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="flex-grow px-6 py-4 rounded-full bg-white/5 border border-white/20 focus:outline-none focus:border-[#ffb400] text-white placeholder-gray-400"
                            />
                            <button className="bg-[#ffb400] hover:bg-yellow-500 text-[#004080] font-bold px-8 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg">
                                Subscribe Now
                            </button>
                        </div>
                    </div>

                    {/* Bottom Links */}
                    <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 border-t border-white/10 pt-8">
                        <p>© 2024 YOYO Fun. All Rights Reserved.</p>
                        <div className="flex gap-6 mt-4 md:mt-0">
                            <a href="#" className="hover:text-[#ffb400] transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-[#ffb400] transition-colors">Terms of Use</a>
                            <a href="#" className="hover:text-[#ffb400] transition-colors">Sitemap</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
