
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchIcon, PawPrintIcon, VetIcon, UserIcon, HomeIcon, CheckCircleIcon, VideoIcon } from '../components/icons';
import { MOCK_SERVICES, MOCK_PRODUCTS } from '../data';
import type { Service } from '../types';
import ProductCard from '../components/ProductCard';

const serviceIcons: { [key: string]: React.FC<any> } = { VetIcon, PawPrintIcon, UserIcon, HomeIcon, VideoIcon };

const offerImages = [
  'https://placehold.co/600x300/E0F2FE/0891B2?text=50%25+OFF%0APet+Food',
  'https://placehold.co/600x300/FEFCE8/EAB308?text=Free+Vet%0AConsultation',
  'https://placehold.co/600x300/F3E8FF/9333EA?text=New+Toys%0ACollection',
  'https://placehold.co/600x300/E0F2F1/0D9488?text=Grooming%0ASpecials',
];

const OfferCarousel: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % offerImages.length);
        }, 5000); // Rotate every 5 seconds

        return () => clearInterval(intervalId); // Cleanup on component unmount
    }, []);

    return (
        <div className="relative w-full aspect-[2/1] overflow-hidden rounded-xl">
            {offerImages.map((src, index) => (
                <img
                    key={index}
                    src={src}
                    alt={`Offer ${index + 1}`}
                    className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                        index === currentIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                />
            ))}
        </div>
    );
};

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
    const Icon = serviceIcons[service.icon];
    return (
        <div className="flex-shrink-0 w-48 mr-4 bg-white rounded-2xl shadow-md p-4 flex flex-col items-center text-center">
            <div className="p-3 bg-blue-100 rounded-full mb-3">
                {Icon && <Icon className="w-6 h-6 text-blue-600" />}
            </div>
            <h3 className="font-bold text-gray-800">{service.name}</h3>
            <p className="text-sm text-gray-500 mb-3">{service.duration}</p>
            <button className="w-full bg-blue-600 text-white font-bold py-2 rounded-lg">
                Book ₹{service.price}
            </button>
        </div>
    );
};

const HomeScreen: React.FC = () => {
    const bestsellers = MOCK_PRODUCTS.filter(p => ['Food & Treats', 'Toys', 'Pharmacy'].includes(p.category));
    const location = useLocation();
    const navigate = useNavigate();
    const [successMessage, setSuccessMessage] = useState('');
    
    useEffect(() => {
        let message = '';
        if (location.state?.bookingSuccess) {
            message = 'Booking Confirmed!';
        } else if (location.state?.petBookingSuccess) {
            message = 'Pet Booking Confirmed!';
        }

        if (message) {
            setSuccessMessage(message);
            const timer = setTimeout(() => {
                setSuccessMessage('');
                // Clean up state from history
                navigate(location.pathname, { replace: true, state: {} });
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [location.state, navigate, location.pathname]);


  return (
    <div className="p-4 space-y-6">
       <AnimatePresence>
            {successMessage && (
                <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-green-100 text-green-800 font-bold py-3 px-6 rounded-full shadow-lg border border-green-200 flex items-center gap-2"
                >
                    <CheckCircleIcon className="w-5 h-5" />
                    <span>{successMessage}</span>
                </motion.div>
            )}
        </AnimatePresence>
      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search 'dog food' or 'grooming'..."
          className="w-full bg-white border border-gray-200 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      
      <OfferCarousel />

      <div>
        <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-gray-800">Services near you</h2>
            <Link to="/app/services" className="text-sm font-bold text-blue-600">SEE ALL</Link>
        </div>
        <div className="flex overflow-x-auto pb-2 -mx-4 px-4">
          {MOCK_SERVICES.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-gray-800 mb-3">Bestsellers</h2>
        <div className="grid grid-cols-2 gap-4">
            {bestsellers.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;