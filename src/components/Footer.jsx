import React from 'react';

const Footer = () => {
    const links = {
        "Parks & Tickets": ["Theme Parks", "Water Parks", "Tickets", "Annual Passes"],
        "Places to Stay": ["Resort Hotels", "Compare Hotels", "Special Offers"],
        "Help": ["Contact Us", "Guest Services", "Help Center", "Privacy Policy"],
        "Disney Account": ["Sign In", "Create Account", "My Dashboard"]
    };

    return (
        <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
            <div className="container mx-auto px-4">
                {/* Logo and Main Links Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-2 md:col-span-1 mb-6 md:mb-0">
                        <div className="text-3xl font-extrabold text-disney-blue mb-4 tracking-tighter">
                            DISNEY<span className="font-light">WORLD</span>
                        </div>
                        <p className="text-sm text-gray-500">
                            Come and enjoy the magic of Disney World!
                        </p>
                    </div>

                    {Object.entries(links).map(([category, items]) => (
                        <div key={category}>
                            <h4 className="font-bold text-disney-blue mb-4 text-sm uppercase tracking-wider">{category}</h4>
                            <ul className="space-y-2">
                                {items.map((item) => (
                                    <li key={item}>
                                        <a href="#" className="text-sm text-gray-600 hover:text-disney-lightBlue hover:underline">
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Global Footer Bar */}
                <div className="border-t border-gray-200 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4 md:mb-0">
                        <a href="#" className="hover:text-disney-darkBlue">About Disney</a>
                        <a href="#" className="hover:text-disney-darkBlue">Support</a>
                        <a href="#" className="hover:text-disney-darkBlue">Careers</a>
                        <a href="#" className="hover:text-disney-darkBlue">Terms of Use</a>
                        <a href="#" className="hover:text-disney-darkBlue">Privacy Policy</a>
                    </div>

                    <div className="text-center md:text-right">
                        <p>© Disney. All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
