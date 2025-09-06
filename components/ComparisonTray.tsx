
import React from 'react';
import { Link } from 'react-router-dom';
import { useComparison } from '../contexts/ComparisonContext';
import { VEHICLES } from '../constants';
import { XCircleIcon } from './icons/XCircleIcon';

const ComparisonTray: React.FC = () => {
  const { comparisonList, removeFromCompare, clearComparison } = useComparison();
  
  if (comparisonList.length === 0) {
    return null;
  }

  const comparisonVehicles = VEHICLES.filter(v => comparisonList.includes(v.id));

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800/95 backdrop-blur-sm border-t border-gray-700 shadow-2xl z-40 animate-slide-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-28">
          <div className="flex items-center gap-4 overflow-x-auto">
            <h3 className="text-lg font-bold text-white hidden sm:block flex-shrink-0">Compare ({comparisonList.length}/4)</h3>
            {comparisonVehicles.map(vehicle => (
              <div key={vehicle.id} className="relative group flex-shrink-0">
                <img src={vehicle.images[0]} alt={vehicle.model} className="w-24 h-16 object-cover rounded-md"/>
                <button
                  onClick={() => removeFromCompare(vehicle.id)}
                  className="absolute -top-2 -right-2 bg-gray-800 rounded-full text-gray-400 hover:text-white transition-opacity opacity-0 group-hover:opacity-100"
                  aria-label={`Remove ${vehicle.make} ${vehicle.model} from comparison`}
                >
                  <XCircleIcon className="w-6 h-6"/>
                </button>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 pl-4">
            <Link 
              to="/compare" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md transition-colors"
            >
              Compare
            </Link>
            <button
              onClick={clearComparison}
              className="text-gray-400 hover:text-white font-semibold hidden sm:block"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>
       <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ComparisonTray;
