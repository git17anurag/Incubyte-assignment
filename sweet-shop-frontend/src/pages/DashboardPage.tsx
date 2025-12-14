import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { sweetsAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import SweetCard from '../components/SweetCard';
import type { SearchSweetQuery } from '../types';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState<SearchSweetQuery>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  const { data: sweetsData, isLoading, error } = useQuery({
    queryKey: ['sweets', searchQuery],
    queryFn: () => {
      if (Object.keys(searchQuery).length === 0) {
        return sweetsAPI.getAll();
      }
      return sweetsAPI.search(searchQuery);
    },
  });

  const sweets = sweetsData?.sweets || [];

  // Get unique categories for filter
  const categories = Array.from(new Set(sweets.map(sweet => sweet.category)));

  const handleSearch = () => {
    const query: SearchSweetQuery = {};
    
    if (searchTerm.trim()) {
      query.name = searchTerm.trim();
    }
    
    if (selectedCategory) {
      query.category = selectedCategory;
    }
    
    if (priceRange.min) {
      query.minPrice = parseFloat(priceRange.min);
    }
    
    if (priceRange.max) {
      query.maxPrice = parseFloat(priceRange.max);
    }
    
    setSearchQuery(query);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setPriceRange({ min: '', max: '' });
    setSearchQuery({});
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">😞</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h2>
        <p className="text-gray-600">Failed to load sweets. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Welcome to Sweet Shop, {user?.email}! 🍭
        </h1>
        <p className="text-xl text-gray-600">
          Discover our delicious collection of sweets and treats
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Search & Filter</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search by name
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Enter sweet name..."
              className="input-field"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field"
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Min Price
            </label>
            <input
              type="number"
              value={priceRange.min}
              onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
              placeholder="0.00"
              min="0"
              step="0.01"
              className="input-field"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Max Price
            </label>
            <input
              type="number"
              value={priceRange.max}
              onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
              placeholder="100.00"
              min="0"
              step="0.01"
              className="input-field"
            />
          </div>
        </div>
        
        <div className="flex space-x-3">
          <button onClick={handleSearch} className="btn-primary">
            Search
          </button>
          <button onClick={clearFilters} className="btn-secondary">
            Clear Filters
          </button>
        </div>
      </div>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Available Sweets ({sweets.length})
          </h2>
        </div>

        {sweets.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No sweets found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or check back later for new arrivals.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sweets.map((sweet) => (
              <SweetCard key={sweet.id} sweet={sweet} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;