
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PROPERTIES } from '../constants';
import { Star, MapPin, Share, Heart, CheckCircle, Sparkles, User, Info, Calendar } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { Property } from '../types';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [aiInsights, setAiInsights] = useState<{ summary?: string; sellingPoints?: string[] } | null>(null);
  const [priceAdvice, setPriceAdvice] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    const p = PROPERTIES.find(item => item.id === id);
    if (p) {
      setProperty(p);
      fetchAiData(p);
    }
  }, [id]);

  const fetchAiData = async (p: Property) => {
    setLoadingAi(true);
    const [insights, advice] = await Promise.all([
      geminiService.getPropertyInsights(p),
      geminiService.getPriceAdvisor(p.location, p.price)
    ]);
    setAiInsights(insights);
    setPriceAdvice(advice || '');
    setLoadingAi(false);
  };

  if (!property) return <div className="p-20 text-center">Loading property...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.name}</h1>
          <div className="flex items-center gap-4 text-sm font-medium">
            <div className="flex items-center gap-1">
              <Star size={16} className="text-yellow-400 fill-current" />
              <span>{property.rating}</span>
              <span className="text-gray-400">({property.reviews} reviews)</span>
            </div>
            <div className="flex items-center gap-1 text-indigo-600">
              <MapPin size={16} />
              <span className="underline">{property.location}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors border">
            <Share size={16} /> Share
          </button>
          <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors border">
            <Heart size={16} /> Save
          </button>
        </div>
      </div>

      {/* Gallery */}
      <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[500px] mb-12 rounded-[2rem] overflow-hidden">
        <div className="col-span-2 row-span-2">
          <img src={property.image} className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer" alt="Main" />
        </div>
        <div className="col-span-1 row-span-1">
          <img src="https://picsum.photos/600/600?random=1" className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer" alt="Detail 1" />
        </div>
        <div className="col-span-1 row-span-1">
          <img src="https://picsum.photos/600/600?random=2" className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer" alt="Detail 2" />
        </div>
        <div className="col-span-1 row-span-1">
          <img src="https://picsum.photos/600/600?random=3" className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer" alt="Detail 3" />
        </div>
        <div className="col-span-1 row-span-1">
          <img src="https://picsum.photos/600/600?random=4" className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer" alt="Detail 4" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Info */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between border-b pb-8 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{property.type} hosted by {property.host.name}</h2>
              <p className="text-gray-500">{property.bedrooms} bedrooms • {property.bathrooms} baths • {property.sqft} sq ft</p>
            </div>
            <div className="relative">
              <img src={property.host.avatar} className="w-14 h-14 rounded-full border-2 border-white shadow-lg" alt="host" />
              {property.host.isSuperhost && (
                <div className="absolute -bottom-1 -right-1 bg-indigo-600 text-white p-1 rounded-full shadow-md">
                  <Star size={10} fill="currentColor" />
                </div>
              )}
            </div>
          </div>

          {/* AI Insights Card */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 mb-10 border border-indigo-100 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-indigo-600" size={24} />
              <h3 className="text-lg font-bold text-indigo-900">AI Listing Insights</h3>
              {loadingAi && <span className="ml-2 animate-pulse text-xs text-indigo-400">Analyzing...</span>}
            </div>
            
            {aiInsights ? (
              <div className="space-y-6">
                <p className="text-indigo-900/80 leading-relaxed font-medium italic">
                   "{aiInsights.summary}"
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {aiInsights.sellingPoints?.map((point, idx) => (
                    <div key={idx} className="bg-white/60 p-4 rounded-2xl flex items-start gap-3">
                      <CheckCircle size={18} className="text-indigo-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm font-semibold text-gray-800">{point}</span>
                    </div>
                  ))}
                </div>
                {priceAdvice && (
                  <div className="bg-white/40 p-3 rounded-xl border border-white/60 text-xs text-indigo-800 flex items-center gap-2">
                    <Info size={14} />
                    <strong>Smart Value Check:</strong> {priceAdvice}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">Generating premium insights to help your decision...</p>
            )}
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-bold mb-4">About this space</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              {property.description}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">What this place offers</h3>
            <div className="grid grid-cols-2 gap-y-4">
              {property.amenities.map(amenity => (
                <div key={amenity} className="flex items-center gap-4 text-gray-700">
                  <CheckCircle size={20} className="text-gray-400" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Booking Widget */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-white border border-gray-200 rounded-3xl shadow-xl p-8">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900">${property.price}</span>
                <span className="text-gray-500">/ night</span>
              </div>
              <div className="flex items-center gap-1 text-sm font-medium">
                <Star size={14} className="text-yellow-400 fill-current" />
                <span>{property.rating}</span>
                <span className="text-gray-400">({property.reviews})</span>
              </div>
            </div>

            <div className="border border-gray-300 rounded-xl mb-6 overflow-hidden">
              <div className="grid grid-cols-2 border-b">
                <div className="p-3 border-r">
                  <label className="block text-[10px] font-bold uppercase text-gray-500">Check-in</label>
                  <input type="date" className="w-full text-sm outline-none bg-transparent" defaultValue="2024-05-15" />
                </div>
                <div className="p-3">
                  <label className="block text-[10px] font-bold uppercase text-gray-500">Check-out</label>
                  <input type="date" className="w-full text-sm outline-none bg-transparent" defaultValue="2024-05-20" />
                </div>
              </div>
              <div className="p-3">
                <label className="block text-[10px] font-bold uppercase text-gray-500">Guests</label>
                <select className="w-full text-sm outline-none bg-transparent appearance-none cursor-pointer">
                  <option>1 guest</option>
                  <option selected>2 guests</option>
                  <option>3 guests</option>
                  <option>4 guests</option>
                </select>
              </div>
            </div>

            <button 
              onClick={() => navigate(`/booking/${property.id}`)}
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95 mb-4"
            >
              Reserve
            </button>
            <p className="text-center text-sm text-gray-500 mb-6">You won't be charged yet</p>

            <div className="space-y-4 text-gray-600 border-t pt-6">
              <div className="flex justify-between">
                <span className="underline">$850 x 5 nights</span>
                <span>$4,250</span>
              </div>
              <div className="flex justify-between">
                <span className="underline">Cleaning fee</span>
                <span>$120</span>
              </div>
              <div className="flex justify-between">
                <span className="underline">Service fee</span>
                <span>$48</span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 text-lg border-t pt-4">
                <span>Total</span>
                <span>$4,418</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
