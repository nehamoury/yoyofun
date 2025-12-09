import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const BlogsSection = () => {
    const blogs = [
        {
            id: 1,
            title: "Top 10 Rides You Must Try",
            category: "Attractions",
            date: "Dec 12, 2024",
            author: "John Doe",
            image: "https://images.unsplash.com/photo-1513889961551-628c1871217e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            excerpt: "Discover the most thrilling and exciting rides that everyone is talking about this season."
        },
        {
            id: 2,
            title: "Summer Food Festival",
            category: "Events",
            date: "Dec 10, 2024",
            author: "Jane Smith",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            excerpt: "Get ready for a culinary journey with our upcoming international food festival."
        },
        {
            id: 3,
            title: "Tips for a Perfect Family Visit",
            category: "Tips",
            date: "Dec 08, 2024",
            author: "Mike Johnson",
            image: "https://images.unsplash.com/photo-1605218427368-35b019b8bdc0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            excerpt: "Everything you need to know to make your family trip stress-free and memorable."
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fadeInUp">
                    <span className="text-[#ffb400] font-bold tracking-wider uppercase">Latest News</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-[#004080] mt-2 group">
                        Our Latest Blogs
                        <div className="h-1 w-24 bg-[#ffb400] mx-auto mt-4 rounded-full transform origin-left group-hover:scale-x-150 transition-transform duration-500"></div>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogs.map((blog, index) => (
                        <div
                            key={blog.id}
                            className={`bg-[#f9f4e8] rounded-2xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fadeInUp animation-delay-${index * 100}`}
                        >
                            <div className="relative h-60 overflow-hidden">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 bg-[#ffb400] text-[#004080] text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wide">
                                    {blog.category}
                                </div>
                            </div>
                            <div className="p-8">
                                <div className="flex items-center text-gray-500 text-xs mb-4 space-x-4">
                                    <div className="flex items-center">
                                        <Calendar size={14} className="mr-1 text-[#ffb400]" />
                                        {blog.date}
                                    </div>
                                    <div className="flex items-center">
                                        <User size={14} className="mr-1 text-[#ffb400]" />
                                        {blog.author}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-[#004080] mb-3 group-hover:text-[#ffb400] transition-colors">
                                    {blog.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                                    {blog.excerpt}
                                </p>
                                <button className="text-[#004080] font-bold text-sm uppercase flex items-center group-hover:text-[#ffb400] transition-colors">
                                    Read More <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-2 transition-transform" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogsSection;
