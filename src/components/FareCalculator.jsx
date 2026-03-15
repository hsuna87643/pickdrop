import React, { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';

const FareCalculator = () => {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [distance, setDistance] = useState('');
  const [calculatedFare, setCalculatedFare] = useState(null);

  const RATE_PER_KM = 50;

  const handleCalculate = (e) => {
    e.preventDefault();
    if (!pickup || !dropoff || !distance) return;
    
    const distNum = parseFloat(distance);
    if (isNaN(distNum)) return;

    setCalculatedFare(distNum * RATE_PER_KM);
  };

  const handleBooking = () => {
    if (!calculatedFare) return;
    
    const message = `Hello Pick&Drive,\nPickup: ${pickup}\nDrop: ${dropoff}\nEstimated Distance: ${distance} km\nEstimated Fare: Rs ${calculatedFare}\n\nPlease confirm my ride.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/923704980700?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 w-full max-w-md mx-auto relative z-10 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Instant Fare Calculator</h2>
      
      <form onSubmit={handleCalculate} className="space-y-4">
        <div className="relative">
          <div className="absolute top-3 left-3 text-gray-400">
            <MapPin size={20} className="text-primary"/>
          </div>
          <input
            type="text"
            placeholder="Pickup Location"
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            required
          />
        </div>

        <div className="relative">
          <div className="absolute top-3 left-3 text-gray-400">
            <Navigation size={20} className="text-accent"/>
          </div>
          <input
            type="text"
            placeholder="Drop Location"
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
            required
          />
        </div>

        <div className="relative">
          <input
            type="number"
            step="0.1"
            placeholder="Estimated Distance (km)"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary hover:bg-teal-800 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
        >
          Check Fare
        </button>
      </form>

      {calculatedFare !== null && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100 animate-fade-in transition-all duration-300">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Distance:</span>
            <span className="font-semibold">{distance} km</span>
          </div>
          <div className="flex justify-between items-center mb-4 text-lg">
            <span className="text-gray-800 font-medium">Estimated Fare:</span>
            <span className="font-bold text-primary">Rs {calculatedFare}</span>
          </div>
          <button
            onClick={handleBooking}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 flex justify-center items-center gap-2"
          >
            Confirm Ride on WhatsApp
          </button>
        </div>
      )}
    </div>
  );
};

export default FareCalculator;
