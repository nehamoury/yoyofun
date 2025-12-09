import React, { useState, useEffect } from 'react';
import { Search, User, ShoppingCart, Menu, X, Phone, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" }, // Placeholder
        { name: "Attractions", path: "/things-to-do" },
        { name: "Facilities", path: "/facilities" }, // Placeholder
        { name: "Gallery", path: "/gallery" }, // Placeholder
        { name: "Contact", path: "/help-rules" }
    ];

    return (
        <>
            {/* Top Bar */}
            <div className="bg-[#004080] text-white py-3 hidden md:block">
                <div className="container mx-auto px-4 flex justify-between items-center text-sm font-medium">
                    <div className="flex gap-6">
                        <span className="flex items-center gap-2">
                            <Mail size={16} className="text-[#ffb400]" />
                            info@yoyofun.com
                        </span>
                        <span className="flex items-center gap-2">
                            <Phone size={16} className="text-[#ffb400]" />
                            +123 456 7890
                        </span>
                    </div>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-[#ffb400] transition-colors">Book Tickets</a>
                        <span>|</span>
                        <a href="#" className="hover:text-[#ffb400] transition-colors">Special Offers</a>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav
                className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
                    ? 'bg-white shadow-lg py-2'
                    : 'bg-transparent py-4'
                    }`}
            >
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <Link to="/" className="text-3xl font-extrabold tracking-tight">
                            <span className={scrolled ? 'text-[#004080]' : 'text-[#004080] md:text-black drop-shadow-md'}>YOYO</span>
                            <span className="text-[#ffb400] drop-shadow-md">FUN</span>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`text-sm font-bold uppercase tracking-wide transition-colors hover:text-[#ffb400] ${scrolled ? 'text-[#1a1a1a]' : 'text-gray-800 drop-shadow-md'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        {/* Right Actions */}
                        <div className="hidden md:flex items-center gap-4">
                            <button className={`p-2 transition-colors hover:text-[#ffb400] ${scrolled ? 'text-[#1a1a1a]' : 'text-white drop-shadow-md'}`}>
                                <Search size={20} />
                            </button>
                            <button className="bg-[#ffb400] hover:bg-yellow-500 text-white px-6 py-2.5 rounded-full font-bold text-sm uppercase transition-all transform hover:scale-105 shadow-md">
                                Buy Tickets
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden text-[#004080]"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-6 px-4 flex flex-col gap-4 animate-fadeInDown">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-lg font-bold text-[#1a1a1a] hover:text-[#ffb400] border-b border-gray-100 pb-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button className="bg-[#ffb400] text-white w-full py-3 rounded-lg font-bold uppercase mt-2">
                            Buy Tickets
                        </button>
                    </div>
                )}
            </nav>
        </>
    );
};

export default Navigation;
