import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const GallerySection = () => {
    const images = [
        "https://images.unsplash.com/photo-1576435728678-368326071852?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1513889961551-628c1871217e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1628038596041-b06259c00b0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1532978087968-3e42b26c7d24?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1579633878305-481e1144f77c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1582653240455-4aec90ddab60?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1502136969935-8d8eef54d77b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1598460676450-84c1f964e5aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    ];

    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <section className="py-20 bg-[#f9f4e8]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fadeInUp">
                    <span className="text-[#ffb400] font-bold tracking-wider uppercase">Photo Gallery</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-[#004080] mt-2 group">
                        Capture the Moment
                        <div className="h-1 w-24 bg-[#ffb400] mx-auto mt-4 rounded-full transform origin-left group-hover:scale-x-150 transition-transform duration-500"></div>
                    </h2>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((img, index) => (
                        <div
                            key={index}
                            className={`relative group overflow-hidden rounded-xl cursor-pointer shadow-lg animate-fadeInUp animation-delay-${index * 50} ${index === 0 || index === 7 ? 'col-span-2 row-span-2' : 'col-span-1 row-span-1'
                                }`}
                            onClick={() => setSelectedImage(img)}
                        >
                            <img
                                src={img}
                                alt={`Gallery ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <ZoomIn className="text-white w-10 h-10 transform scale-0 group-hover:scale-100 transition-transform duration-300" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox / Modal */}
            {selectedImage && (
                <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fadeIn">
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-8 right-8 text-white hover:text-[#ffb400] transition-colors"
                    >
                        <X size={40} />
                    </button>
                    <img
                        src={selectedImage}
                        alt="Zoomed"
                        className="max-w-full max-h-[90vh] rounded-lg shadow-2xl animate-zoomIn"
                    />
                </div>
            )}
        </section>
    );
};

export default GallerySection;
