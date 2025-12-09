import React from 'react';
import HeroCarousel from '../components/HeroCarousel';
import AboutParkSection from '../components/AboutParkSection';
import FacilitiesSection from '../components/FacilitiesSection';
import WaterSlidesSection from '../components/WaterSlidesSection';
import FeaturedAttractionsSection from '../components/FeaturedAttractionsSection';
import CTASection from '../components/CTASection';
import LiveShowsSection from '../components/LiveShowsSection';
import MagicNightsSection from '../components/MagicNightsSection';
import GallerySection from '../components/GallerySection';
import TestimonialsSection from '../components/TestimonialsSection';
import FAQSection from '../components/FAQSection';
import BlogsSection from '../components/BlogsSection';
import PartnersSection from '../components/PartnersSection';
import PlanningSection from '../components/PlanningSection';

const HomePage = () => {
    return (
        <div className="bg-[#f9f4e8] overflow-hidden">
            {/* 1. Hero Carousel */}
            <HeroCarousel />

            {/* 2. About Section */}
            <AboutParkSection />

            {/* 3. Facilities Section */}
            <FacilitiesSection />

            {/* 4. Water Slides Section (Existing - Updated) */}
            <WaterSlidesSection />

            {/* 5. Featured Attractions */}
            <FeaturedAttractionsSection />

            {/* 6. Call To Action (New) */}
            <CTASection />

            {/* 7. Live Shows */}
            <LiveShowsSection />

            {/* 8. Magic Nights */}
            <MagicNightsSection />

            {/* 9. Photo Gallery (New) */}
            <GallerySection />

            {/* 10. Testimonials (New) */}
            <TestimonialsSection />

            {/* 11. FAQ Section */}
            <FAQSection />

            {/* 12. Latest Blogs */}
            <BlogsSection />

            {/* 13. Partners (New) */}
            <PartnersSection />

            {/* 14. Planning Section (Existing) */}
            <PlanningSection />
        </div>
    );
};

export default HomePage;
