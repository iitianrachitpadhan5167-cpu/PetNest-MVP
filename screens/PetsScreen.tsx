import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../data';
import type { Product as Pet } from '../types'; // Using alias for clarity

const PetCard: React.FC<{ pet: Pet }> = ({ pet }) => {
    const navigate = useNavigate();

    const handleCheckout = () => {
        navigate('/app/order-summary', { state: { item: pet, type: 'pet' } });
    }

    return (
        <div className="bg-white rounded-2xl shadow-lg p-1 relative overflow-hidden">
            {pet.verified && (
                <div className={`absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded-full z-10 ${pet.listingType === 'buy' ? 'bg-cyan-100 text-cyan-700' : 'bg-green-100 text-green-700'}`}>
                    {pet.listingType === 'buy' ? 'VERIFIED BREEDER' : 'VERIFIED SHELTER'}
                </div>
            )}
            <img src={pet.image} alt={pet.name} className="w-full h-48 object-cover rounded-xl" />
            <div className="p-4">
                <div className="flex justify-between items-center">
                    <div>
                        <h4 className="text-2xl font-bold text-gray-900">{pet.name}</h4>
                        <p className="text-gray-500">{pet.breed}</p>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">
                        {pet.price > 0 ? `₹${pet.price.toLocaleString()}` : 'FREE'}
                    </p>
                </div>
                <div className="flex gap-2 mt-3">
                    <span className="bg-gray-100 text-gray-700 text-sm font-semibold px-3 py-1 rounded-full">{pet.gender}</span>
                    <span className="bg-gray-100 text-gray-700 text-sm font-semibold px-3 py-1 rounded-full">{pet.age}</span>
                </div>
                <button 
                    onClick={handleCheckout}
                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl mt-4">
                    {pet.listingType === 'buy' ? 'Request Callback' : 'Adopt Now'}
                </button>
            </div>
        </div>
    );
};


const PetsScreen: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'buy' | 'adopt'>('adopt');

    const pets = useMemo(() => 
        MOCK_PRODUCTS.filter(p => p.category === 'Pets' && p.listingType === activeTab),
        [activeTab]
    );

    return (
        <div className="p-4 space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">Find a new friend 🐾</h2>
                <p className="text-gray-500">Choose how you want to bring a pet home.</p>
                <div className="flex gap-3 mt-4">
                    <button 
                        onClick={() => setActiveTab('adopt')}
                        className={`flex-1 font-bold py-3 rounded-xl transition-colors ${activeTab === 'adopt' ? 'bg-blue-600 text-white' : 'bg-white text-gray-800 border border-gray-300'}`}
                    >
                        Adopt
                    </button>
                    <button 
                        onClick={() => setActiveTab('buy')}
                        className={`flex-1 font-bold py-3 rounded-xl transition-colors ${activeTab === 'buy' ? 'bg-blue-600 text-white' : 'bg-white text-gray-800 border border-gray-300'}`}
                    >
                        Buy
                    </button>
                </div>
            </div>
            
            <div className="space-y-4">
                {pets.map(pet => (
                    <PetCard key={pet.id} pet={pet} />
                ))}
            </div>
        </div>
    );
};

export default PetsScreen;