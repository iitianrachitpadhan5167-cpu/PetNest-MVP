
import React from 'react';
import { MOCK_DOCTORS } from '../data';
import type { Doctor } from '../types';
import { VetIcon } from '../components/icons';

const DoctorCard: React.FC<{ doctor: Doctor }> = ({ doctor }) => (
    <div className="bg-white p-4 rounded-xl shadow-sm">
        <div className="flex items-start">
            <div className="w-12 h-12 rounded-full bg-purple-200 text-purple-700 font-bold flex items-center justify-center mr-4 text-xl">
                {doctor.initials}
            </div>
            <div className="flex-grow">
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg text-gray-800">{doctor.name}</h3>
                    <div className="flex items-center bg-yellow-400 text-yellow-900 font-bold text-xs px-2 py-0.5 rounded">
                        ⭐ {doctor.rating}
                    </div>
                </div>
                <p className="text-sm text-gray-600">{doctor.specialty}</p>
                <p className="text-sm text-gray-500">{doctor.experience} years exp • {doctor.distance}km</p>
            </div>
        </div>
        <div className="flex gap-3 mt-4">
            <button className="flex-1 bg-blue-50 text-blue-700 font-bold py-3 rounded-lg text-center">
                <p>CLINIC VISIT</p>
                <p>₹{doctor.clinicPrice}</p>
            </button>
            <button className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-lg text-center">
                <p>HOME VISIT</p>
                <p>₹{doctor.homePrice}</p>
            </button>
        </div>
    </div>
);

const VetScreen: React.FC = () => {
    return (
        <div className="p-4 space-y-6">
            <div className="bg-red-50 p-4 rounded-xl flex justify-between items-center">
                <div>
                    <h2 className="font-bold text-red-700">Medical Emergency?</h2>
                    <p className="text-sm text-red-600">Connect with a vet in 2 mins</p>
                    <button className="mt-2 bg-red-500 text-white font-bold px-4 py-2 rounded-lg">SOS Call Now</button>
                </div>
                <VetIcon className="w-12 h-12 text-red-400" />
            </div>

            <div>
                <h2 className="text-lg font-bold text-gray-800 mb-3">Available Doctors</h2>
                <div className="space-y-4">
                    {MOCK_DOCTORS.map(doc => <DoctorCard key={doc.id} doctor={doc} />)}
                </div>
            </div>
        </div>
    );
};

export default VetScreen;
