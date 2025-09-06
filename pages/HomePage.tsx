
import React from 'react';
import { Link } from 'react-router-dom';
import VehicleCard from '../components/VehicleCard';
import { VEHICLES, TESTIMONIALS } from '../constants';
import type { Testimonial } from '../types';

const Hero: React.FC = () => (
  <div className="relative h-[60vh] md:h-[80vh] bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/hero/1920/1080')" }}>
    <div className="absolute inset-0 bg-black/60"></div>
    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
      <h1 className="text-4xl md:text-6xl font-black uppercase tracking-wider">Find Your Next Ride</h1>
      <p className="mt-4 text-lg md:text-xl max-w-2xl">The premier destination for luxury and performance vehicles. Unmatched selection and unparalleled service.</p>
      <div className="mt-8 flex space-x-4">
        <Link to="/inventory" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105">View Inventory</Link>
        <Link to="/contact" className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors">Contact Us</Link>
      </div>
    </div>
  </div>
);

const FeaturedVehicles: React.FC = () => {
  const featured = VEHICLES.slice(0, 3);
  return (
    <section className="py-16 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-center text-white">Featured Inventory</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map(vehicle => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}
        </div>
        <div className="text-center mt-12">
          <Link to="/inventory" className="text-blue-400 hover:text-blue-300 font-semibold text-lg">
            View All Vehicles &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
};

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-gray-800 p-8 rounded-lg shadow-lg">
        <p className="text-gray-300 italic">"{testimonial.quote}"</p>
        <div className="flex items-center mt-6">
            <img className="w-12 h-12 rounded-full object-cover" src={testimonial.image} alt={testimonial.name} />
            <div className="ml-4">
                <p className="font-bold text-white">{testimonial.name}</p>
                <p className="text-sm text-gray-400">{testimonial.location}</p>
            </div>
        </div>
    </div>
);

const Testimonials: React.FC = () => (
    <section className="py-16 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-center text-white">What Our Clients Say</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
                {TESTIMONIALS.map((testimonial, index) => <TestimonialCard key={index} testimonial={testimonial} />)}
            </div>
        </div>
    </section>
);


const HomePage: React.FC = () => {
  return (
    <div>
      <Hero />
      <FeaturedVehicles />
      <Testimonials />
    </div>
  );
};

export default HomePage;
