
import React, { useState, useMemo, useEffect } from 'react';
import VehicleCard from '../components/VehicleCard';
import { VEHICLES } from '../constants';
import type { Vehicle } from '../types';
import { SearchIcon } from '../components/icons/SearchIcon';

const INVENTORY_FILTERS_KEY = 'inventoryFilters';
const INVENTORY_SEARCH_KEY = 'inventorySearchTerm';
const INVENTORY_SORT_KEY = 'inventorySortOrder';

const InventoryPage: React.FC = () => {
  const [filters, setFilters] = useState(() => {
    try {
      const savedFilters = localStorage.getItem(INVENTORY_FILTERS_KEY);
      return savedFilters ? JSON.parse(savedFilters) : {
        make: '',
        price: 1000000,
        mileage: 20000,
        fuelType: 'All',
      };
    } catch (error) {
      console.error("Failed to parse filters from localStorage", error);
      return {
        make: '',
        price: 1000000,
        mileage: 20000,
        fuelType: 'All',
      };
    }
  });

  const [searchTerm, setSearchTerm] = useState(() => localStorage.getItem(INVENTORY_SEARCH_KEY) || '');
  const [sortOrder, setSortOrder] = useState(() => localStorage.getItem(INVENTORY_SORT_KEY) || 'price-desc');
  
  useEffect(() => {
    localStorage.setItem(INVENTORY_FILTERS_KEY, JSON.stringify(filters));
    localStorage.setItem(INVENTORY_SEARCH_KEY, searchTerm);
    localStorage.setItem(INVENTORY_SORT_KEY, sortOrder);
  }, [filters, searchTerm, sortOrder]);


  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };
  
  const clearFilters = () => {
    setFilters({
      make: '',
      price: 1000000,
      mileage: 20000,
      fuelType: 'All',
    });
    setSearchTerm('');
    localStorage.removeItem(INVENTORY_FILTERS_KEY);
    localStorage.removeItem(INVENTORY_SEARCH_KEY);
  }

  const uniqueMakes = useMemo(() => Array.from(new Set(VEHICLES.map(v => v.make))), []);

  const filteredAndSortedVehicles = useMemo(() => {
    let filtered = VEHICLES.filter(vehicle => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        searchLower === '' ? true : (
          vehicle.make.toLowerCase().includes(searchLower) ||
          vehicle.model.toLowerCase().includes(searchLower) ||
          vehicle.year.toString().includes(searchLower) ||
          vehicle.description.toLowerCase().includes(searchLower)
        );

      const matchesFilters =
        (filters.make ? vehicle.make === filters.make : true) &&
        (vehicle.price <= filters.price) &&
        (vehicle.mileage <= filters.mileage) &&
        (filters.fuelType === 'All' ? true : vehicle.fuelType === filters.fuelType);

      return matchesSearch && matchesFilters;
    });

    return filtered.sort((a, b) => {
      switch (sortOrder) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'year-desc': return b.year - a.year;
        case 'mileage-asc': return a.mileage - b.mileage;
        default: return 0;
      }
    });
  }, [filters, searchTerm, sortOrder]);


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-white">Our Inventory</h1>
        <p className="mt-2 text-lg text-gray-300">Explore our curated collection of performance and luxury vehicles.</p>
      </div>

      {/* Prominent Search Bar */}
      <div className="my-16">
        <div className="relative max-w-3xl mx-auto">
            <span className="absolute inset-y-0 left-0 flex items-center pl-6">
                <SearchIcon className="h-7 w-7 text-gray-400" />
            </span>
            <input
                type="text"
                placeholder="Search by Make, Model, or Keyword..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-gray-800 text-white placeholder-gray-400 border-2 border-gray-700 rounded-full py-5 pl-16 pr-6 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                aria-label="Search inventory"
            />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-1/4 bg-gray-800 p-6 rounded-lg h-fit sticky top-24">
          <h3 className="text-xl font-bold mb-4">Filters</h3>
          <div className="space-y-6">
             <div>
              <label htmlFor="make" className="block text-sm font-medium text-gray-300 mb-1">Make</label>
              <select id="make" name="make" value={filters.make} onChange={handleFilterChange} className="w-full bg-gray-700 text-white border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">All Makes</option>
                {uniqueMakes.map(make => <option key={make} value={make}>{make}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-300 mb-1">Max Price: ${Number(filters.price).toLocaleString()}</label>
              <input type="range" id="price" name="price" min="50000" max="1000000" step="10000" value={filters.price} onChange={handleFilterChange} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"/>
            </div>
            <div>
              <label htmlFor="mileage" className="block text-sm font-medium text-gray-300 mb-1">Max Mileage: {Number(filters.mileage).toLocaleString()} mi</label>
              <input type="range" id="mileage" name="mileage" min="0" max="50000" step="500" value={filters.mileage} onChange={handleFilterChange} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"/>
            </div>
            <div>
              <label htmlFor="fuelType" className="block text-sm font-medium text-gray-300 mb-1">Fuel Type</label>
              <select id="fuelType" name="fuelType" value={filters.fuelType} onChange={handleFilterChange} className="w-full bg-gray-700 text-white border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>All</option>
                <option>Gasoline</option>
                <option>Electric</option>
                <option>Hybrid</option>
              </select>
            </div>
             <button onClick={clearFilters} className="w-full bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-md transition-colors">
               Clear Filters
             </button>
          </div>
        </aside>

        {/* Inventory Grid */}
        <main className="w-full lg:w-3/4">
           <div className="flex justify-between items-center mb-6">
                <p className="text-gray-300">{filteredAndSortedVehicles.length} vehicles found</p>
                <select value={sortOrder} onChange={e => setSortOrder(e.target.value)} className="bg-gray-700 text-white border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="price-desc">Price: High to Low</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="year-desc">Year: Newest First</option>
                    <option value="mileage-asc">Mileage: Lowest First</option>
                </select>
            </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredAndSortedVehicles.map(vehicle => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default InventoryPage;
