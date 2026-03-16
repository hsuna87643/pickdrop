import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Navigation, Car, Sparkles, Users, Loader2 } from 'lucide-react';
import { useJsApiLoader, Autocomplete } from '@react-google-maps/api';

const GOOGLE_MAPS_API_KEY = 'AIzaSyCYvXe0zITgUeFsTwm6Y11N8t5sBmdHCoU';
const LIBRARIES = ['places'];

const FareCalculator = () => {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [distance, setDistance] = useState('');
  const [vehicle, setVehicle] = useState('standard');
  const [calculatedFare, setCalculatedFare] = useState(null);
  const [isLoadingDistance, setIsLoadingDistance] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const pickupRef = useRef(null);
  const dropoffRef = useRef(null);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
    libraries: LIBRARIES,
  });

  const VEHICLE_RATES = {
    standard: { rate: 50, name: 'Standard', icon: Car, desc: 'Reliable everyday car' },
    premium: { rate: 80, name: 'Premium', icon: Sparkles, desc: 'Luxury travel experience' },
    van: { rate: 100, name: 'Family Van', icon: Users, desc: 'Spacious for 5+ people' },
  };

  const calculateRouteDistance = async (origin, destination) => {
    if (!origin || !destination || !window.google) return;

    setIsLoadingDistance(true);
    setErrorMsg('');
    
    try {
      // eslint-disable-next-line no-undef
      const directionsService = new google.maps.DirectionsService();
      const results = await directionsService.route({
        origin: origin,
        destination: destination,
        // eslint-disable-next-line no-undef
        travelMode: google.maps.TravelMode.DRIVING,
      });

      if (results.routes && results.routes.length > 0) {
        const route = results.routes[0];
        const distanceInMeters = route.legs[0].distance.value;
        const distanceInKm = (distanceInMeters / 1000).toFixed(1);
        
        setDistance(distanceInKm);
        
        // Auto calculate fare
        const finalRate = VEHICLE_RATES[vehicle].rate;
        setCalculatedFare(Math.round(distanceInKm * finalRate));
      }
    } catch (error) {
      console.error("Error calculating directions:", error);
      setErrorMsg("Could not calculate route. Please check locations.");
      setDistance('');
      setCalculatedFare(null);
    } finally {
      setIsLoadingDistance(false);
    }
  };

  // Listen to changes in pickup and dropoff to trigger auto-calculation
  useEffect(() => {
    if (pickup && dropoff) {
      calculateRouteDistance(pickup, dropoff);
    }
  }, [pickup, dropoff, vehicle]);

  const onPickupPlaceChanged = () => {
    if (pickupRef.current) {
      const place = pickupRef.current.getPlace();
      if (place && place.formatted_address) {
        setPickup(place.formatted_address);
      }
    }
  };

  const onDropoffPlaceChanged = () => {
    if (dropoffRef.current) {
      const place = dropoffRef.current.getPlace();
      if (place && place.formatted_address) {
        setDropoff(place.formatted_address);
      }
    }
  };

  const handleBooking = () => {
    if (!calculatedFare) return;

    const selVehicle = VEHICLE_RATES[vehicle].name;
    const message = `Hello Pick&Drive,\n\n🚗 *Ride Request*\n*Vehicle Type:* ${selVehicle}\n*Pickup:* ${pickup}\n*Drop:* ${dropoff}\n*Estimated Distance:* ${distance} km\n*Estimated Fare:* Rs ${calculatedFare}\n\nPlease confirm my ride.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/923704980700?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-6 md:p-8 w-full max-w-md mx-auto relative z-10 border border-white/50">
      <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-gradient-to-br from-teal-400 to-primary rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-24 h-24 bg-gradient-to-tr from-accent to-yellow-300 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

      <h2 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 mb-6 text-center">
        Instant Fare Estimate
      </h2>

      <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-2xl relative overflow-x-auto hide-scrollbar">
        {Object.entries(VEHICLE_RATES).map(([key, data]) => {
          const Icon = data.icon;
          const isActive = vehicle === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setVehicle(key)}
              className={`flex-1 flex flex-col items-center justify-center py-3 px-2 rounded-xl text-sm transition-all duration-300 relative z-10 ${
                isActive ? 'bg-white text-primary shadow-sm ring-1 ring-gray-200' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <Icon size={20} className={`mb-1 ${isActive ? 'text-primary' : 'text-gray-400'}`} />
              <span className={`font-semibold ${isActive ? '' : 'font-medium'}`}>{data.name}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {/* Pickup Location */}
        <div className="relative group">
          <div className="absolute top-3.5 left-4 text-gray-400 transition-colors group-focus-within:text-primary z-10">
            <MapPin size={20} />
          </div>
          {isLoaded ? (
            <Autocomplete
              onLoad={(autocomplete) => (pickupRef.current = autocomplete)}
              onPlaceChanged={onPickupPlaceChanged}
              options={{ componentRestrictions: { country: 'pk' } }}
            >
              <input
                type="text"
                placeholder="Search Pickup Location"
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50/80 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-800 placeholder-gray-400"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
              />
            </Autocomplete>
          ) : (
            <input
               type="text"
               placeholder="Loading maps..."
               className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl"
               disabled
            />
          )}
        </div>

        {/* Dropoff Location */}
        <div className="relative group">
          <div className="absolute top-3.5 left-4 text-gray-400 transition-colors group-focus-within:text-accent z-10">
            <Navigation size={20} />
          </div>
          {isLoaded ? (
            <Autocomplete
              onLoad={(autocomplete) => (dropoffRef.current = autocomplete)}
              onPlaceChanged={onDropoffPlaceChanged}
              options={{ componentRestrictions: { country: 'pk' } }}
            >
              <input
                type="text"
                placeholder="Search Dropoff Location"
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50/80 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all text-gray-800 placeholder-gray-400"
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
              />
            </Autocomplete>
          ) : (
            <input
               type="text"
               placeholder="Loading maps..."
               className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl"
               disabled
            />
          )}
        </div>
        
        {errorMsg && (
          <p className="text-red-500 text-sm text-center font-medium bg-red-50 p-2 rounded-lg">{errorMsg}</p>
        )}
      </div>

      {isLoadingDistance && (
         <div className="flex justify-center items-center py-8 text-primary">
            <Loader2 className="w-8 h-8 animate-spin" />
            <span className="ml-2 font-medium">Calculating true distance...</span>
         </div>
      )}

      {!isLoadingDistance && calculatedFare !== null && (
        <div className="mt-8 p-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl text-white shadow-2xl animate-fade-in transition-all duration-300 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 text-white/5 pointer-events-none">
            {React.createElement(VEHICLE_RATES[vehicle].icon, { size: 120 })}
          </div>
          <div className="relative z-10">
            <div className="flex justify-between items-end mb-6 border-b border-white/10 pb-4">
              <div>
                <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider font-semibold">Total Est. Fare</p>
                <p className="text-4xl font-black text-white">Rs <span className="text-accent">{calculatedFare}</span></p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm font-medium">{distance} km <br/><span className="text-[10px] text-gray-500">(Driving Distance)</span></p>
                <p className="text-teal-400 text-xs font-bold mt-1 uppercase tracking-widest">{VEHICLE_RATES[vehicle].name}</p>
              </div>
            </div>
            <button
              onClick={handleBooking}
              className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white font-black py-4 px-4 rounded-xl transition-all duration-300 flex justify-center items-center gap-3 shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:shadow-[0_0_25px_rgba(37,211,102,0.5)] active:scale-[0.98]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
              </svg>
              Confirm on WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FareCalculator;
