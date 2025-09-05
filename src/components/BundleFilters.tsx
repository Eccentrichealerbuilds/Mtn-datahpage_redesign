import React, { useState } from 'react';
import { Filter, ChevronDown, Zap } from 'lucide-react';
const BundleFilters = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [dataSize, setDataSize] = useState('All Sizes');
  const [validity, setValidity] = useState('All Durations');
  const filters = ['All', 'Daily', 'Weekly', 'Monthly', 'Yearly'];
  return <div className="mb-12 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 flex items-center">
          <span className="bg-yellow-500 text-white p-1 rounded-md mr-2">
            <Zap size={18} />
          </span>
          Explore Data Plans
        </h2>
        <button onClick={() => setFiltersOpen(!filtersOpen)} className="md:hidden flex items-center space-x-2 bg-white dark:bg-slate-800 px-4 py-2 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:border-yellow-500 dark:hover:border-yellow-400 transition-colors">
          <Filter size={18} className="text-yellow-500" />
          <span>Filters</span>
          <ChevronDown size={16} className={`transition-transform ${filtersOpen ? 'rotate-180' : ''} text-yellow-500`} />
        </button>
      </div>
      <div className={`space-y-6 bg-white dark:bg-slate-800 rounded-2xl shadow-md border border-slate-200 dark:border-slate-700 p-6 transition-all duration-300 ${filtersOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'} md:max-h-none md:opacity-100`}>
        <div className="flex flex-wrap gap-2 mb-6">
          {filters.map(filter => <button key={filter} className={`px-4 py-2 rounded-full transition-all ${activeFilter === filter ? 'bg-yellow-500 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-700 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 text-slate-700 dark:text-slate-300'}`} onClick={() => setActiveFilter(filter)}>
              {filter}
            </button>)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">
              Data Size
            </label>
            <select className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-yellow-500 dark:focus:ring-yellow-400 focus:border-yellow-500 dark:focus:border-yellow-400" value={dataSize} onChange={e => setDataSize(e.target.value)}>
              <option>All Sizes</option>
              <option>0-500MB</option>
              <option>500MB-2GB</option>
              <option>2GB-5GB</option>
              <option>5GB+</option>
            </select>
          </div>
          <div className="relative">
            <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">
              Price Range: ₦{priceRange[0]} - ₦{priceRange[1]}
            </label>
            <div className="px-2">
              <input type="range" min="0" max="10000" step="500" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])} className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-500" />
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>₦0</span>
              <span>₦5,000</span>
              <span>₦10,000</span>
            </div>
          </div>
          <div className="relative">
            <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">
              Validity
            </label>
            <select className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-yellow-500 dark:focus:ring-yellow-400 focus:border-yellow-500 dark:focus:border-yellow-400" value={validity} onChange={e => setValidity(e.target.value)}>
              <option>All Durations</option>
              <option>1-7 Days</option>
              <option>1-4 Weeks</option>
              <option>1-3 Months</option>
              <option>6+ Months</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition-colors shadow-sm hover:shadow-md flex items-center">
            <Filter size={16} className="mr-2" />
            Apply Filters
          </button>
        </div>
      </div>
    </div>;
};
export default BundleFilters;