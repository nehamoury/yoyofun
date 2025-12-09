import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ParksTicketsPage from './pages/ParksTicketsPage';
import PlacesToStayPage from './pages/PlacesToStayPage';
import ThingsToDoPage from './pages/ThingsToDoPage';
import ShopPage from './pages/ShopPage';
import HelpRulesPage from './pages/HelpRulesPage';

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col bg-white">
                <Navigation />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/parks-tickets" element={<ParksTicketsPage />} />
                        <Route path="/places-to-stay" element={<PlacesToStayPage />} />
                        <Route path="/things-to-do" element={<ThingsToDoPage />} />
                        <Route path="/shop" element={<ShopPage />} />
                        <Route path="/help-rules" element={<HelpRulesPage />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
