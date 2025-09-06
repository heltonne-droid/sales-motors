
import React from 'react';

const ServicePage: React.FC = () => {
    const specialOffers = [
        { title: 'Synthetic Oil Change', price: '$89.99', description: 'Includes filter change and multi-point inspection.' },
        { title: 'Brake Service Special', price: '15% Off', description: 'Discount on pads and rotor replacement.' },
        { title: 'Tire Rotation & Balance', price: '$49.95', description: 'Extend the life of your tires with our expert service.' }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-white">Service & Parts</h1>
                <p className="mt-2 text-lg text-gray-300">Keep your vehicle in peak condition with our expert technicians.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Service Scheduling Form */}
                <div className="bg-gray-800 p-8 rounded-lg">
                    <h2 className="text-2xl font-bold mb-6">Schedule Service</h2>
                    <form className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" placeholder="First Name" className="bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                            <input type="text" placeholder="Last Name" className="bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                        </div>
                        <input type="email" placeholder="Email Address" className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                        <input type="tel" placeholder="Phone Number" className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                             <input type="text" placeholder="Vehicle Make" className="bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                             <input type="text" placeholder="Model" className="bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                             <input type="text" placeholder="Year" className="bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                        </div>
                        <select className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500">
                            <option>Select Service Type</option>
                            <option>Oil Change</option>
                            <option>Brake Inspection</option>
                            <option>Tire Service</option>
                            <option>General Maintenance</option>
                            <option>Other</option>
                        </select>
                        <input type="date" className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500 text-gray-400" />
                        <textarea placeholder="Describe the issue or requested service..." rows={4} className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"></textarea>
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition-colors">Request Appointment</button>
                    </form>
                </div>

                {/* Special Offers */}
                <div className="bg-gray-800 p-8 rounded-lg">
                    <h2 className="text-2xl font-bold mb-6">Current Offers</h2>
                    <div className="space-y-6">
                        {specialOffers.map((offer, index) => (
                            <div key={index} className="bg-gray-700/50 p-6 rounded-md border-l-4 border-blue-500">
                                <h3 className="text-xl font-bold text-white">{offer.title}</h3>
                                <p className="text-2xl font-black text-blue-400 my-2">{offer.price}</p>
                                <p className="text-gray-300">{offer.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicePage;
