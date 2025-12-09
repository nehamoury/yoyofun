import React, { useState } from 'react';

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "Q1. What are the park's operating hours?",
            answer: "Our park is open from 10:00 AM to 9:00 PM, every day including weekends and holidays. Festival hours may extend during special events."
        },
        {
            question: "Q2. Can I book tickets online?",
            answer: "Yes, you can easily book tickets online through our website or mobile app. Online booking offers exclusive discounts and faster entry."
        },
        {
            question: "Q3. Are there discounts for children or senior citizens?",
            answer: "Yes, we offer special discounted rates for children under 12 and senior citizens above 60. Family packages are also available."
        },
        {
            question: "Q4. Do I need to print my ticket?",
            answer: "No, you don't need to print your ticket. Simply show the QR code on your mobile device at the entrance for quick entry."
        },
        {
            question: "Q5. What types of activities are available for residents?",
            answer: "We offer water slides, wave pools, lazy rivers, kids zones, food courts, and private cabana rentals for a complete experience."
        }
    ];

    return (
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Left Side - Text Content */}
                    <div className="animate-fadeInUp">
                        <span className="text-xs font-semibold text-orange-500 mb-3 block">● Frequently Asked Questions</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                            Everything you need to know before visiting
                        </h2>
                        <p className="text-gray-600 text-sm mb-8 leading-relaxed">
                            Have questions before your big day? We've got you covered! From booking details and ticket policies to park facilities and family services,
                        </p>

                        {/* View All FAQs Button */}
                        <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-6 py-3 rounded-lg transition-all hover:scale-105 shadow-lg flex items-center gap-2">
                            View All FAQs →
                        </button>
                    </div>

                    {/* Right Side - FAQ Accordion */}
                    <div className="space-y-4 animate-fadeInUp animation-delay-200">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg"
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                                    className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                                >
                                    <span className="text-gray-900 font-semibold text-base pr-4">
                                        {faq.question}
                                    </span>
                                    <span className="text-2xl font-bold text-gray-600 flex-shrink-0">
                                        {openIndex === index ? '−' : '+'}
                                    </span>
                                </button>

                                {openIndex === index && (
                                    <div className="px-5 pb-5 pt-0 animate-fadeInUp">
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
