
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, Filter, Search } from 'lucide-react';
import { PROPERTIES } from '../constants';
import { Property } from '../types';

// Fix: Use React.FC to allow React-specific props like 'key' when component is used in JSX map
const PropertyCard: React.FC<{ property: Property }> = ({ property }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/property/${property.id}`)}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-3">
        <img 
          src={property.image} 
          alt={property.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4">
          <button className="p-2 bg-white/30 backdrop-blur-md rounded-full text-white hover:bg-white/50 transition-colors">
            <Star size={18} fill="currentColor" />
          </button>
        </div>
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
          <p className="text-sm font-bold text-gray-900">${property.price} <span className="text-gray-500 font-normal">/ night</span></p>
        </div>
      </div>
      
      <div className="flex justify-between items-start mb-1">
        <h3 className="font-semibold text-gray-900 line-clamp-1">{property.name}</h3>
        <div className="flex items-center gap-1">
          <Star size={14} className="text-yellow-400 fill-current" />
          <span className="text-sm font-medium">{property.rating}</span>
        </div>
      </div>
      <div className="flex items-center gap-1 text-sm text-gray-500 mb-1">
        <MapPin size={14} />
        <span>{property.location}</span>
      </div>
      <p className="text-xs text-gray-400">{property.bedrooms} beds • {property.type}</p>
    </div>
  );
};

// Fix: Use React.FC to allow React-specific props like 'key' when component is used in JSX map
const FilterBadge: React.FC<{ label: string; active: boolean; onClick: () => void }> = ({ label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-medium transition-all ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
        : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-400'
    }`}
  >
    {label}
  </button>
);

const Home = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Villa', 'Apartment', 'Penthouse', 'Cabin'];

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter(p => {
      const matchesFilter = filter === 'All' || p.type === filter;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
      {/* Hero Search Section */}
      <section className="mb-12 relative overflow-hidden rounded-[2.5rem] bg-indigo-900 p-12 md:p-24 text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 to-purple-900/90 z-0"></div>
        <img 
          src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40 z-[-1]"
          alt="hero"
        />
        
        <div className="relative z-10 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Find your sanctuary <br/> in the perfect stay.
          </h1>
          <p className="text-indigo-100 text-lg mb-10 opacity-90">
            Discover hand-picked premium properties across the globe, selected for design and comfort.
          </p>
          
          <div className="bg-white p-2 rounded-3xl shadow-2xl flex flex-col md:flex-row gap-2">
            <div className="flex-grow flex items-center px-4 gap-3">
              <Search className="text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Where are you going?"
                className="w-full py-4 bg-transparent outline-none text-gray-800 placeholder-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
              Search Stays
            </button>
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-10 overflow-x-auto pb-4 custom-scrollbar">
        <div className="p-3 bg-gray-100 rounded-2xl">
          <Filter size={20} className="text-gray-600" />
        </div>
        {categories.map(cat => (
          <FilterBadge 
            key={cat} 
            label={cat} 
            active={filter === cat} 
            onClick={() => setFilter(cat)} 
          />
        ))}
      </div>

      {/* Listings Grid */}
      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProperties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="inline-block p-6 bg-gray-100 rounded-full mb-4">
            <Search size={48} className="text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">No properties found</h3>
          <p className="text-gray-500">Try adjusting your filters or search terms.</p>
          <button 
            onClick={() => {setFilter('All'); setSearchQuery('');}}
            className="mt-6 text-indigo-600 font-bold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
