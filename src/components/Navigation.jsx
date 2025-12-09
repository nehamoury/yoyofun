import React, { useState } from 'react';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';

const Navigation = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-white shadow-md font-sans">
            {/* Top Utility Bar */}
            <div className="bg-disney-darkBlue text-white text-xs py-2 px-4 hidden md:flex justify-end space-x-6">
                <a href="#" className="hover:text-disney-lightBlue transition-colors">Sign In or Create Account</a>
                <a href="#" className="hover:text-disney-lightBlue transition-colors">United States (English)</a>
            </div>

            {/* Main Navigation */}
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo Area */}
                <div className="flex items-center">
                    <button
                        className="md:hidden mr-4 text-disney-blue"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    <a href="/" className="text-2xl md:text-3xl font-bold text-disney-blue tracking-tight">
                        <span className="font-extrabold">DISNEY</span> <span className="font-light">WORLD</span>
                    </a>
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex space-x-8 text-sm font-semibold text-disney-blue">
                    <a href="#" className="hover:text-disney-lightBlue hover:border-b-2 hover:border-disney-lightBlue pb-1 transition-all">Parks & Tickets</a>
                    <a href="#" className="hover:text-disney-lightBlue hover:border-b-2 hover:border-disney-lightBlue pb-1 transition-all">Places to Stay</a>
                    <a href="#" className="hover:text-disney-lightBlue hover:border-b-2 hover:border-disney-lightBlue pb-1 transition-all">Things to Do</a>
                    <a href="#" className="hover:text-disney-lightBlue hover:border-b-2 hover:border-disney-lightBlue pb-1 transition-all">Shop</a>
                    <a href="#" className="hover:text-disney-lightBlue hover:border-b-2 hover:border-disney-lightBlue pb-1 transition-all">Help & Rules</a>
                </div>

                {/* Icons */}
                <div className="flex items-center space-x-4 text-disney-blue">
                    <button className="hover:text-disney-lightBlue transition-colors">
                        <Search size={20} />
                    </button>
                    <button className="hover:text-disney-lightBlue transition-colors hidden md:block">
                        <ShoppingCart size={20} />
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 py-4 px-4 flex flex-col space-y-4">
                    <a href="#" className="text-lg font-medium text-disney-blue border-b border-gray-100 pb-2">Parks & Tickets</a>
                    <a href="#" className="text-lg font-medium text-disney-blue border-b border-gray-100 pb-2">Places to Stay</a>
                    <a href="#" className="text-lg font-medium text-disney-blue border-b border-gray-100 pb-2">Things to Do</a>
                    <a href="#" className="text-lg font-medium text-disney-blue border-b border-gray-100 pb-2">Shop</a>
                    <a href="#" className="text-lg font-medium text-disney-blue border-b border-gray-100 pb-2">Sign In</a>
                </div>
            )}
        </nav>
    );
};

export default Navigation;
