'use client';

import { useState } from 'react';
import { vehicles } from '@/lib/data';
import { useCart } from '@/lib/cart-context';

export default function VehicleSelector() {
  const [year, setYear] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const { addToCart, clearCart } = useCart();

  const uniqueYears = [...new Set(vehicles.map(v => v.year))].sort((a, b) => b - a);
  const uniqueMakes = year
    ? [...new Set(vehicles.filter(v => v.year === parseInt(year)).map(v => v.make))]
    : [];
  const uniqueModels = year && make
    ? [...new Set(vehicles.filter(v => v.year === parseInt(year) && v.make === make).map(v => v.model))]
    : [];

  const handleGo = () => {
    if (year && make && model) {
      console.log(`Selected vehicle: ${year} ${make} ${model}`);
      // In a real app, this would filter products or navigate to filtered results
      alert(`Showing parts for ${year} ${make} ${model}`);
    }
  };

  return (
    <div className="bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold whitespace-nowrap">Select Your Vehicle:</span>
            
            <select
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                setMake('');
                setModel('');
              }}
              className="bg-white text-gray-800 px-4 py-2 rounded-md font-medium min-w-[120px]"
            >
              <option value="">Year</option>
              {uniqueYears.map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>

            <select
              value={make}
              onChange={(e) => {
                setMake(e.target.value);
                setModel('');
              }}
              disabled={!year}
              className="bg-white text-gray-800 px-4 py-2 rounded-md font-medium min-w-[120px] disabled:opacity-50"
            >
              <option value="">Make</option>
              {uniqueMakes.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>

            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              disabled={!make}
              className="bg-white text-gray-800 px-4 py-2 rounded-md font-medium min-w-[120px] disabled:opacity-50"
            >
              <option value="">Model</option>
              {uniqueModels.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>

            <button
              onClick={handleGo}
              disabled={!year || !make || !model}
              className="bg-white text-blue-600 px-6 py-2 rounded-md font-semibold hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Go
            </button>
          </div>
          
          <button 
            onClick={() => {
              setYear('');
              setMake('');
              setModel('');
            }}
            className="text-blue-100 hover:text-white underline text-sm"
          >
            Clear Selection
          </button>
        </div>
      </div>
    </div>
  );
}
