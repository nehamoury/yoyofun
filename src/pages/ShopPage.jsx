import React from 'react';

const ShopPage = () => {
    const products = [
        { id: 1, name: "YOYO Fun T-Shirt", price: "₹499", category: "Apparel" },
        { id: 2, name: "Water Bottle", price: "₹299", category: "Accessories" },
        { id: 3, name: "Sunscreen SPF 50", price: "₹399", category: "Essentials" },
        { id: 4, name: "Swim Goggles", price: "₹599", category: "Accessories" },
        { id: 5, name: "Beach Towel", price: "₹799", category: "Essentials" },
        { id: 6, name: "Waterproof Phone Case", price: "₹699", category: "Accessories" }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero */}
            <div className="relative bg-gradient-to-r from-orange-600 to-red-600 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-4 animate-fadeInDown">Shop</h1>
                    <p className="text-xl animate-fadeInUp animation-delay-200">Take home memories and essentials</p>
                </div>
            </div>

            {/* Products Grid */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <div key={product.id} className={`bg-white rounded-xl shadow-lg p-6 hover-lift animate-fadeInUp animation-delay-${index * 100}`}>
                            <div className="h-40 bg-gradient-to-br from-blue-200 to-purple-200 rounded-lg mb-4 flex items-center justify-center">
                                <span className="text-5xl">🛍️</span>
                            </div>
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{product.category}</span>
                            <h3 className="text-xl font-bold text-disney-blue mt-2 mb-2">{product.name}</h3>
                            <div className="flex items-center justify-between">
                                <span className="text-2xl font-bold text-disney-blue">{product.price}</span>
                                <button className="bg-disney-blue hover:bg-disney-light-blue text-white font-bold py-2 px-4 rounded-lg transition-all">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ShopPage;
