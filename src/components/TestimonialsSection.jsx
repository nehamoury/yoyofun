import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            id: 1,
            name: "Sarah Johnson",
            role: "Family Visitor",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
            rating: 5,
            quote: "The best theme park experience we've ever had! The rides are thrilling and the staff is so friendly. My kids didn't want to leave."
        },
        {
            id: 2,
            name: "Michael Chen",
            role: "Adventure Seeker",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
            rating: 5,
            quote: "Incredible attention to detail in every attraction. The Magic Nights show was absolutely breathtaking. Worth every penny!"
        },
        {
            id: 3,
            name: "Emily Davis",
            role: "Annual Pass Holder",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
            rating: 4,
            quote: "I visit every month and there's always something new to see. The food festivals are amazing and the queues are well managed."
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="py-20 bg-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-[#ffb400]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#004080]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fadeInUp">
                    <span className="text-[#ffb400] font-bold tracking-wider uppercase">What Visitors Say</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-[#004080] mt-2">
                        Customer Reviews
                    </h2>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {testimonials.map((item) => (
                                <div key={item.id} className="w-full flex-shrink-0 px-4">
                                    <div className="bg-[#f9f4e8] rounded-3xl p-8 md:p-12 text-center relative mx-auto max-w-3xl shadow-lg border border-white/50">
                                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#ffb400] text-[#004080] w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
                                            <Quote size={32} />
                                        </div>

                                        <div className="mt-8 mb-6">
                                            <div className="flex justify-center gap-1 mb-4">
                                                {[...Array(item.rating)].map((_, i) => (
                                                    <Star key={i} size={20} className="fill-[#ffb400] text-[#ffb400]" />
                                                ))}
                                            </div>
                                            <p className="text-xl md:text-2xl text-gray-600 italic leading-relaxed mb-8">
                                                "{item.quote}"
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-center gap-4">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
                                            />
                                            <div className="text-left">
                                                <h4 className="font-bold text-[#004080] text-lg">{item.name}</h4>
                                                <p className="text-sm text-gray-500 uppercase tracking-wide">{item.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prevTestimonial}
                        className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#004080] hover:bg-[#ffb400] hover:text-[#004080] transition-colors"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={nextTestimonial}
                        className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#004080] hover:bg-[#ffb400] hover:text-[#004080] transition-colors"
                    >
                        <ChevronRight size={24} />
                    </button>

                    {/* Dots */}
                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-[#004080] w-8' : 'bg-gray-300 hover:bg-[#ffb400]'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
