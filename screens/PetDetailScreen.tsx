
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../data';
import { ArrowLeftIcon, MapPinIcon } from '../components/icons';

const PetDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const pet = MOCK_PRODUCTS.find(p => p.id === parseInt(id || ''));

  if (!pet) {
    return (
      <div className="flex flex-col h-full items-center justify-center p-4">
        <h2 className="text-xl font-bold">Pet not found</h2>
        <button onClick={() => navigate('/app/pets')} className="mt-4 text-blue-600 font-semibold">
          Back to Pets
        </button>
      </div>
    );
  }

  const handleAction = () => {
    if (pet.listingType === 'buy') {
        navigate('/app/order-summary', { state: { item: pet, type: 'pet_booking' } });
    } else {
        navigate('/app/order-summary', { state: { item: pet, type: 'pet' } });
    }
  };
  
  const isBooking = pet.listingType === 'buy';
  const priceLabel = isBooking ? 'Booking Advance' : 'Adoption Fee';
  const priceToShow = isBooking ? pet.advancePrice : pet.price;
  const buttonLabel = isBooking ? 'Book Now' : 'Adopt Now';

  return (
    <div className="flex flex-col h-full bg-white">
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center p-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white/70 backdrop-blur-sm rounded-full shadow-md">
          <ArrowLeftIcon className="w-6 h-6 text-gray-800" />
        </button>
      </header>

      <div className="flex-grow overflow-y-auto">
        <div className="w-full aspect-square bg-gray-200">
           {pet.videoUrl ? (
                <video src={pet.videoUrl} autoPlay muted loop playsInline className="w-full h-full object-cover" />
           ) : (
                <img src={pet.image} alt={pet.name} className="w-full h-full object-cover" />
           )}
        </div>

        <div className="p-4 space-y-6">
            <div>
                <div className="flex justify-between items-start">
                    <h1 className="text-3xl font-bold text-gray-800">{pet.name}</h1>
                    <p className="text-2xl font-bold text-blue-600">
                        {isBooking ? `₹${pet.price?.toLocaleString()}`: (pet.price > 0 ? `₹${pet.price?.toLocaleString()}` : 'FREE')}
                    </p>
                </div>
                <p className="text-gray-500 font-semibold">{pet.breed}</p>
                 <div className="flex gap-2 mt-3">
                    <span className="bg-gray-100 text-gray-700 text-sm font-semibold px-3 py-1 rounded-full">{pet.gender}</span>
                    <span className="bg-gray-100 text-gray-700 text-sm font-semibold px-3 py-1 rounded-full">{pet.age}</span>
                </div>
            </div>

            <div>
                <h3 className="font-bold text-gray-800">About {pet.name}</h3>
                <p className="text-gray-600 mt-1">{pet.description}</p>
            </div>
            
            {pet.breederInfo && (
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                    <h3 className="font-bold text-gray-800">{pet.breederInfo.name}</h3>
                     <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                        <MapPinIcon className="w-4 h-4 text-gray-500" />
                        <span>{pet.breederInfo.location}</span>
                    </div>
                    {pet.verified && <p className="text-xs font-bold text-cyan-700 mt-2">VERIFIED BREEDER</p>}
                </div>
            )}
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 bg-white sticky bottom-0">
        <div className="flex justify-between items-center">
            <div>
                <p className="text-gray-500 text-sm -mb-1">{priceLabel}</p>
                <p className="text-2xl font-bold">
                    {priceToShow && priceToShow > 0 ? `₹${priceToShow.toLocaleString()}`: 'FREE'}
                </p>
            </div>
            <button 
                onClick={handleAction} 
                className="w-1/2 bg-blue-600 text-white font-bold py-4 rounded-xl text-lg"
            >
                {buttonLabel}
            </button>
        </div>
      </div>
    </div>
  );
};

export default PetDetailScreen;