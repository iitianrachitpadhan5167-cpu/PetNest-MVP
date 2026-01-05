
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_DOCTORS, MOCK_SERVICES } from '../data';
import type { Doctor, Service } from '../types';
import { SirenIcon, VetIcon, PawPrintIcon, UserIcon, HomeIcon, VideoIcon } from '../components/icons';

const serviceIcons: { [key: string]: React.FC<any> } = { VetIcon, PawPrintIcon, UserIcon, HomeIcon, VideoIcon };

const MainServiceCard: React.FC<{ service: Service }> = ({ service }) => {
    const Icon = serviceIcons[service.icon];

    const handleServiceClick = () => {
        if (service.id === 1) { // Vet visit
            const vetSection = document.getElementById('vet-consultation-section');
            vetSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            alert(`Booking for "${service.name}" will be available soon!`);
        }
    };

    return (
        <button onClick={handleServiceClick} className="bg-white p-4 rounded-2xl shadow-sm text-center flex flex-col items-center justify-between aspect-square hover:shadow-lg transition-shadow w-full border">
            <div className="p-3 bg-blue-100 rounded-full">
                {Icon && <Icon className="w-8 h-8 text-blue-600" />}
            </div>
            <div className="mt-2">
                <h3 className="font-bold text-gray-800 leading-tight">{service.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{service.duration}</p>
            </div>
            <p className="font-bold text-blue-600 mt-2">from ₹{service.price}</p>
        </button>
    );
};

const DoctorCard: React.FC<{ doctor: Doctor }> = ({ doctor }) => {
    const navigate = useNavigate();

    const handleBooking = (visitType: 'Clinic' | 'Video Call', price: number) => {
        const service = {
            id: `doc-${doctor.id}-${visitType}`,
            name: `${visitType} with ${doctor.name}`,
            price: price,
            doctor: doctor,
        }
        navigate('/app/booking', { state: { service } });
    };

    return (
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
            <button onClick={() => handleBooking('Clinic', doctor.clinicPrice)} className="flex-1 bg-blue-50 text-blue-700 font-bold py-3 rounded-lg text-center">
                <p>CLINIC VISIT</p>
                <p>₹{doctor.clinicPrice}</p>
            </button>
            <button onClick={() => handleBooking('Video Call', doctor.videoCallPrice)} className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-lg text-center">
                <p>VIDEO CALL</p>
                <p>₹{doctor.videoCallPrice}</p>
            </button>
        </div>
    </div>
    )
};

const specialties = ['All', 'General Surgeon', 'Dermatology', 'Nutritionist', 'Orthopedics', 'Cardiology', 'General Physician'];

const ServicesScreen: React.FC = () => {
    const [activeSpecialty, setActiveSpecialty] = useState('All');

    const filteredDoctors = useMemo(() => {
        if (activeSpecialty === 'All') {
            return MOCK_DOCTORS;
        }
        return MOCK_DOCTORS.filter(doc => doc.specialty === activeSpecialty);
    }, [activeSpecialty]);

    return (
        <div className="space-y-6">
             <div className="p-4">
                <h1 className="text-2xl font-bold text-gray-800">Our Services</h1>
                <p className="text-gray-500">Everything your pet needs, in one place.</p>
            </div>

            <div className="px-4">
                 <div className="grid grid-cols-2 gap-4">
                    {MOCK_SERVICES.map(service => (
                        <MainServiceCard key={service.id} service={service} />
                    ))}
                </div>
            </div>

            <div className="px-4">
                 <div className="bg-gradient-to-r from-red-500 to-orange-500 p-4 rounded-xl flex justify-between items-center text-white shadow-lg shadow-red-500/30">
                    <div>
                        <h2 className="font-bold">Medical Emergency?</h2>
                        <p className="text-sm opacity-90">Connect with a vet in 2 mins</p>
                        <button className="mt-3 bg-white text-red-600 font-bold px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                            <SirenIcon className="w-4 h-4" />
                            SOS Call Now
                        </button>
                    </div>
                    <SirenIcon className="w-16 h-16 text-white opacity-20" />
                </div>
            </div>

            <div id="vet-consultation-section" className="space-y-4 pt-4">
                <div className="px-4">
                     <h2 className="text-xl font-bold text-gray-800">Consult a Specialist</h2>
                    <p className="text-gray-500 text-sm">Find the right doctor for your pet's needs.</p>
                </div>
                
                <div className="sticky top-0 bg-gray-50/80 backdrop-blur-sm py-2 z-10">
                    <div className="flex space-x-3 overflow-x-auto px-4 pb-2 scrollbar-hide">
                        {specialties.map(specialty => (
                            <button
                              key={specialty}
                              onClick={() => setActiveSpecialty(specialty)}
                              className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${
                                activeSpecialty === specialty ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30' : 'bg-white text-gray-700 shadow-sm'
                              }`}
                            >
                              {specialty}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="px-4 pb-4 space-y-4">
                    {filteredDoctors.length > 0 ? (
                        filteredDoctors.map(doc => <DoctorCard key={doc.id} doctor={doc} />)
                    ) : (
                        <div className="text-center text-gray-500 pt-8">
                            <p>No doctors found for this specialty.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ServicesScreen;