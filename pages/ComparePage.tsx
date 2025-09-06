
import React from 'react';
import { Link } from 'react-router-dom';
import { useComparison } from '../contexts/ComparisonContext';
import { VEHICLES } from '../constants';
import type { Vehicle } from '../types';

const ComparePage: React.FC = () => {
    const { comparisonList, clearComparison } = useComparison();
    const vehiclesToCompare = VEHICLES.filter(v => comparisonList.includes(v.id));

    if (vehiclesToCompare.length === 0) {
        return (
            <div className="text-center py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold">No Vehicles to Compare</h1>
                <p className="mt-2 text-gray-300">Please select at least one vehicle from the inventory to compare.</p>
                <Link to="/inventory" className="mt-8 inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105">
                    Back to Inventory
                </Link>
            </div>
        );
    }
    
    const renderFeatures = (features: string[]) => (
      <ul className="list-disc list-inside space-y-1 text-sm">
        {features.map((feature, index) => <li key={index}>{feature}</li>)}
      </ul>
    );

    const specRows: { label: string; key: keyof Vehicle | 'features' }[] = [
      { label: 'Price', key: 'price' },
      { label: 'Mileage', key: 'mileage' },
      { label: 'Engine', key: 'engine' },
      { label: 'Transmission', key: 'transmission' },
      { label: 'Fuel Type', key: 'fuelType' },
      { label: 'VIN', key: 'vin' },
      { label: 'Key Features', key: 'features' },
    ];

    const formatValue = (vehicle: Vehicle, key: keyof Vehicle | 'features') => {
        if (key === 'price') return `$${vehicle.price.toLocaleString()}`;
        if (key === 'mileage') return `${vehicle.mileage.toLocaleString()} mi`;
        if (key === 'features') return renderFeatures(vehicle.features);
        return vehicle[key as keyof Vehicle];
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-4xl font-extrabold text-white">Compare Vehicles</h1>
                    <p className="mt-2 text-lg text-gray-300">Side-by-side specification comparison.</p>
                </div>
                <button onClick={clearComparison} className="text-blue-400 hover:text-blue-300 font-semibold">
                    Clear Comparison
                </button>
            </div>
            
            <div className="overflow-x-auto bg-gray-800 rounded-lg">
                <table className="w-full min-w-[800px] border-collapse text-left">
                    <thead className="bg-gray-700/50">
                        <tr className="border-b-2 border-gray-700">
                            <th className="w-1/5 p-4 sticky left-0 z-10 bg-gray-800">Specification</th>
                            {vehiclesToCompare.map(vehicle => (
                                <th key={vehicle.id} className="w-1/5 p-4 text-center">
                                    <Link to={`/inventory/${vehicle.id}`}>
                                        <img src={vehicle.images[0]} alt={`${vehicle.make} ${vehicle.model}`} className="w-full h-32 object-cover rounded-md mb-2"/>
                                        <p className="font-bold text-lg text-white">{vehicle.make} {vehicle.model}</p>
                                        <p className="text-sm text-gray-400">{vehicle.year}</p>
                                    </Link>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {specRows.map(row => (
                            <tr key={row.key} className="border-b border-gray-700 last:border-b-0">
                                <th className="p-4 sticky left-0 z-10 bg-gray-800 font-semibold text-white align-top">{row.label}</th>
                                {vehiclesToCompare.map(vehicle => (
                                    <td key={vehicle.id} className="p-4 align-top text-gray-300">
                                        {formatValue(vehicle, row.key)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
             <div className="text-center mt-12">
                <Link to="/inventory" className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors">
                    Continue Browsing
                </Link>
            </div>
        </div>
    );
};

export default ComparePage;
