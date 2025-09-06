
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { VEHICLES } from '../constants';
import type { Vehicle } from '../types';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { ChevronRightIcon } from '../components/icons/ChevronRightIcon';

const VehicleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const foundVehicle = VEHICLES.find(v => v.id.toString() === id);
    setVehicle(foundVehicle || null);
    setActiveImage(0); // Reset image on vehicle change
    window.scrollTo(0, 0);
  }, [id]);

  if (!vehicle) {
    return (
        <div className="text-center py-20">
            <h1 className="text-3xl font-bold">Vehicle Not Found</h1>
            <Link to="/inventory" className="text-blue-400 mt-4 inline-block">Back to Inventory</Link>
        </div>
    );
  }

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % vehicle.images.length);
  };

  const prevImage = () => {
    setActiveImage((prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length);
  };

  return (
    <div className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Image Gallery */}
          <div className="lg:col-span-3">
            <div className="relative group">
              <img src={vehicle.images[activeImage]} alt={`${vehicle.make} ${vehicle.model} view ${activeImage + 1}`} className="w-full h-auto object-cover rounded-lg shadow-2xl mb-4 transition-opacity duration-300"/>
              <button onClick={prevImage} aria-label="Previous Image" className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronLeftIcon className="w-6 h-6" />
              </button>
              <button onClick={nextImage} aria-label="Next Image" className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRightIcon className="w-6 h-6" />
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {vehicle.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${vehicle.make} ${vehicle.model} thumbnail ${index + 1}`}
                  onClick={() => setActiveImage(index)}
                  className={`cursor-pointer rounded-md transition-all ${activeImage === index ? 'ring-4 ring-blue-500' : 'opacity-60 hover:opacity-100'}`}
                />
              ))}
            </div>
          </div>

          {/* Vehicle Info */}
          <div className="lg:col-span-2">
            <p className="text-lg font-semibold text-blue-400">{vehicle.year}</p>
            <h1 className="text-4xl lg:text-5xl font-extrabold my-2">{vehicle.make} {vehicle.model}</h1>
            <p className="text-4xl font-black text-blue-500 mb-6">${vehicle.price.toLocaleString()}</p>
            
            <div className="flex space-x-4 mb-8">
               <Link to="/financing" className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105">Apply for Financing</Link>
               <button className="flex-1 text-center bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">Schedule Test Drive</button>
            </div>

            <div className="space-y-4 text-gray-300">
                <h3 className="text-2xl font-bold text-white border-b border-gray-700 pb-2">Vehicle Details</h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    <p><strong>Mileage:</strong></p><p>{vehicle.mileage.toLocaleString()} mi</p>
                    <p><strong>Engine:</strong></p><p>{vehicle.engine}</p>
                    <p><strong>Transmission:</strong></p><p>{vehicle.transmission}</p>
                    <p><strong>Fuel Type:</strong></p><p>{vehicle.fuelType}</p>
                    <p><strong>VIN:</strong></p><p>{vehicle.vin}</p>
                    <p><strong>Stock #:</strong></p><p>{vehicle.stockNumber}</p>
                </div>
            </div>
          </div>
        </div>
        
        {/* Description & Features */}
        <div className="mt-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                 <div>
                     <h3 className="text-2xl font-bold text-white border-b border-gray-700 pb-2 mb-4">Description</h3>
                     <p className="text-gray-300 leading-relaxed">{vehicle.description}</p>
                 </div>
                 <div>
                    <h3 className="text-2xl font-bold text-white border-b border-gray-700 pb-2 mb-4">Key Features</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-300">
                        {vehicle.features.map((feature, index) => <li key={index}>{feature}</li>)}
                    </ul>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetailPage;
