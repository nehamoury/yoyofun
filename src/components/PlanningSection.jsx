import React from 'react';
import { Calendar, Map, CheckCircle, Info } from 'lucide-react';

const NavItem = ({ icon: Icon, title }) => (
    <div className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100 group">
        <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
            <Icon className="text-disney-lightBlue" size={32} />
        </div>
        <span className="text-disney-blue font-semibold text-center group-hover:text-disney-lightBlue transition-colors">{title}</span>
    </div>
);

const PlanningSection = () => {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-disney-blue mb-10">Plan Your Vacation</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 md:px-20">
                    <NavItem icon={Calendar} title="Park Hours" />
                    <NavItem icon={Map} title="Park Map" />
                    <NavItem icon={CheckCircle} title="Make Reservations" />
                    <NavItem icon={Info} title="Help Center" />
                </div>
            </div>
        </section>
    );
};

export default PlanningSection;
