import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import OffersSection from './components/OffersSection';
import ExperiencesSection from './components/ExperiencesSection';
import PlanningSection from './components/PlanningSection';
import Footer from './components/Footer';

function App() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navigation />
            <main className="flex-grow">
                <Hero />
                <OffersSection />
                <ExperiencesSection />
                <PlanningSection />
            </main>
            <Footer />
        </div>
    );
}

export default App;
