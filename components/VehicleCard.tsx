import React from 'react';
import { Link } from 'react-router-dom';
import type { Vehicle } from '../types';
import { GasPumpIcon } from './icons/GasPumpIcon';
import { GaugeIcon } from './icons/GaugeIcon';
import { TransmissionIcon } from './icons/TransmissionIcon';
import { useComparison } from '../contexts/ComparisonContext';
import { PlusCircleIcon } from './icons/PlusCircleIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { CalendarIcon } from './icons/CalendarIcon';

interface VehicleCardProps {
  vehicle: Vehicle;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  const { addToCompare, removeFromCompare, isInCompare, isCompareFull } = useComparison();
  const isSelected = isInCompare(vehicle.id);
  const canBeAdded = !isSelected && isCompareFull;

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isSelected) {
      removeFromCompare(vehicle.id);
    } else if (!isCompareFull) {
      addToCompare(vehicle.id);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <Link to={`/inventory/${vehicle.id}`} className="flex-grow flex flex-col">
        <img className="w-full h-56 object-cover" src={vehicle.images[0]} alt={`${vehicle.make} ${vehicle.model}`} />
        <div className="p-6 flex-grow flex flex-col">
          <div>
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold text-white tracking-tight">{vehicle.make} {vehicle.model}</h3>
              <p className="text-2xl font-black text-blue-500">${vehicle.price.toLocaleString()}</p>
            </div>
            <p className="mt-3 text-sm text-gray-400 line-clamp-3" title={vehicle.description}>
              {vehicle.description}
            </p>
          </div>
          <div className="flex-grow" />
          <div className="pt-4 border-t border-gray-700 grid grid-cols-2 gap-x-4 gap-y-3 text-gray-300 text-sm">
            <div className="flex items-center space-x-2">
                <CalendarIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span>{vehicle.year}</span>
            </div>
            <div className="flex items-center space-x-2">
              <GaugeIcon className="w-5 h-5 text-gray-400" />
              <span>{vehicle.mileage.toLocaleString()} mi</span>
            </div>
            <div className="flex items-center space-x-2">
              <TransmissionIcon className="w-5 h-5 text-gray-400" />
              <span>{vehicle.transmission}</span>
            </div>
            <div className="flex items-center space-x-2">
              <GasPumpIcon className="w-5 h-5 text-gray-400" />
              <span>{vehicle.fuelType}</span>
            </div>
          </div>
        </div>
      </Link>
      <div className="p-4 bg-gray-800 border-t border-gray-700">
        <button
          onClick={handleCompareClick}
          disabled={canBeAdded}
          aria-label={isSelected ? `Remove ${vehicle.make} ${vehicle.model} from comparison` : `Add ${vehicle.make} ${vehicle.model} to comparison`}
          className={`w-full flex items-center justify-center space-x-2 py-2 px-4 rounded-md font-semibold transition-colors
            ${isSelected
              ? 'bg-green-600 hover:bg-green-700 text-white'
              : canBeAdded
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
        >
          {isSelected ? <CheckCircleIcon className="w-5 h-5" /> : <PlusCircleIcon className="w-5 h-5" />}
          <span>{isSelected ? 'Added to Compare' : (canBeAdded ? 'Compare List Full' : 'Add to Compare')}</span>
        </button>
      </div>
    </div>
  );
};

export default VehicleCard;