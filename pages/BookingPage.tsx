
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PROPERTIES } from '../constants';
import { ChevronLeft, CreditCard, ShieldCheck, Zap, Star } from 'lucide-react';
import { Property } from '../types';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const p = PROPERTIES.find(item => item.id === id);
    if (p) setProperty(p);
  }, [id]);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    // In a real app, logic for payment processing goes here
  };

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center animate-in zoom-in-95 duration-500">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
          <Zap size={48} fill="currentColor" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Booking Confirmed!</h1>
        <p className="text-gray-600 mb-10 leading-relaxed text-lg">
          Your stay at <span className="font-bold text-indigo-600">{property?.name}</span> is all set. 
          Expect a welcome email with check-in instructions shortly.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
        >
          Explore More Stays
        </button>
      </div>
    );
  }

  if (!property) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 font-bold mb-8 hover:bg-gray-100 px-4 py-2 rounded-xl transition-all"
      >
        <ChevronLeft size={20} /> Request to book
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Form Column */}
        <div>
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Your trip</h2>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-bold text-gray-900">Dates</p>
                  <p className="text-gray-600">May 15 – 20, 2024</p>
                </div>
                <button className="text-sm font-bold underline">Edit</button>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-bold text-gray-900">Guests</p>
                  <p className="text-gray-600">2 guests</p>
                </div>
                <button className="text-sm font-bold underline">Edit</button>
              </div>
            </div>
          </section>

          <section className="mb-12 border-t pt-10">
            <h2 className="text-2xl font-bold mb-6">Pay with</h2>
            <form onSubmit={handlePay} className="space-y-4">
              <div className="border border-indigo-600 rounded-2xl p-4 flex items-center justify-between bg-indigo-50/50">
                <div className="flex items-center gap-4">
                  <div className="bg-indigo-600 p-2 rounded-lg text-white">
                    <CreditCard size={20} />
                  </div>
                  <div>
                    <p className="font-bold">Credit or Debit Card</p>
                    <p className="text-xs text-gray-500">Secure 256-bit encrypted payment</p>
                  </div>
                </div>
                <div className="w-5 h-5 rounded-full border-4 border-indigo-600 bg-white"></div>
              </div>

              <div className="space-y-4 mt-6">
                <input 
                  required 
                  type="text" 
                  placeholder="Card number" 
                  className="w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-200 transition-shadow" 
                />
                <div className="grid grid-cols-2 gap-4">
                  <input required type="text" placeholder="Expiration (MM/YY)" className="w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-200 transition-shadow" />
                  <input required type="text" placeholder="CVV" className="w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-200 transition-shadow" />
                </div>
                <input required type="text" placeholder="ZIP Code" className="w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-200 transition-shadow" />
              </div>

              <section className="mt-12 border-t pt-10">
                <h3 className="text-lg font-bold mb-4">Required for your trip</h3>
                <div className="flex justify-between items-center bg-gray-50 p-6 rounded-2xl">
                  <div>
                    <p className="font-bold">Message the host</p>
                    <p className="text-sm text-gray-500">Share why you're visiting and who's coming with you.</p>
                  </div>
                  <button className="px-6 py-2 border border-gray-900 rounded-lg font-bold hover:bg-gray-100 transition-colors">Add</button>
                </div>
              </section>

              <div className="mt-12 text-[10px] text-gray-500 leading-relaxed">
                By selecting the button below, I agree to the <span className="underline cursor-pointer">Host's House Rules</span>, <span className="underline cursor-pointer">Ground rules for guests</span>, StaySphere's <span className="underline cursor-pointer">Rebooking and Refund Policy</span>, and that StaySphere can <span className="underline cursor-pointer">charge my payment method</span> if I’m responsible for damage.
              </div>

              <button 
                type="submit"
                className="w-full mt-6 bg-indigo-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95"
              >
                Confirm and Pay
              </button>
            </form>
          </section>
        </div>

        {/* Summary Column */}
        <div className="hidden lg:block">
          <div className="sticky top-28 bg-white border border-gray-200 rounded-[2.5rem] shadow-xl p-10">
            <div className="flex gap-6 pb-8 border-b mb-8">
              <img src={property.image} className="w-32 h-32 rounded-2xl object-cover" alt="Property" />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">{property.type}</p>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{property.name}</h3>
                <div className="flex items-center gap-1 text-sm">
                  <Star size={14} className="text-yellow-400 fill-current" />
                  <span className="font-bold">{property.rating}</span>
                  <span className="text-gray-400">({property.reviews} reviews)</span>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="text-xl font-bold mb-4">Price details</h4>
              <div className="space-y-4 text-gray-600">
                <div className="flex justify-between">
                  <span>$850 x 5 nights</span>
                  <span>$4,250</span>
                </div>
                <div className="flex justify-between">
                  <span>Cleaning fee</span>
                  <span>$120</span>
                </div>
                <div className="flex justify-between">
                  <span>StaySphere service fee</span>
                  <span>$48</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-xl font-extrabold border-t pt-6 mb-8 text-gray-900">
              <span>Total (USD)</span>
              <span>$4,418</span>
            </div>

            <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100 flex gap-4">
              <ShieldCheck className="text-indigo-600 flex-shrink-0" size={24} />
              <div>
                <p className="font-bold text-indigo-900 text-sm">AirCover Protection</p>
                <p className="text-xs text-indigo-800/70 leading-relaxed mt-1">Your booking includes protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
