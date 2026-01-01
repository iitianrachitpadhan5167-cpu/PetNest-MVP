
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, StoreIcon, MapHomeIcon, BikeIcon, PhoneIcon, CheckCircleIcon } from '../components/icons';
import { useUser } from '../context/UserContext';

const statuses = [
    { name: 'Order Placed', description: 'We have received your order.' },
    { name: 'Order Confirmed', description: 'Your order has been confirmed by the store.' },
    { name: 'Out for Delivery', description: 'Your delivery partner is on their way.' },
    { name: 'Arriving Soon', description: 'Your delivery partner is near your location.' },
];

const OrderTrackingScreen: React.FC = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const { userName, address } = useUser();
    const [currentStatusIndex, setCurrentStatusIndex] = useState(0);
    const [eta, setEta] = useState(25); // Starting ETA in minutes

    // Simulate order progress
    useEffect(() => {
        if (currentStatusIndex >= statuses.length) return;

        const progressInterval = setInterval(() => {
            setCurrentStatusIndex(prev => prev + 1);
        }, 5000); // Progress to the next step every 5 seconds

        return () => clearInterval(progressInterval);
    }, [currentStatusIndex]);

    // Simulate ETA countdown
    useEffect(() => {
        if (eta <= 0) return;
        const etaInterval = setInterval(() => {
            setEta(prev => Math.max(0, prev - 1));
        }, 60000); // Decrease ETA every minute

        return () => clearInterval(etaInterval);
    }, [eta]);
    
    const deliveryPathLength = 200; // Total length of the SVG path for animation
    const pathProgress = (currentStatusIndex / (statuses.length - 1)) * deliveryPathLength;


    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="flex items-center p-4 bg-white border-b border-gray-200 sticky top-0 z-20">
                <button onClick={() => navigate('/app/home', { replace: true })} className="mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Tracking Order</h1>
                    <p className="text-sm text-gray-500">ID: #{orderId}</p>
                </div>
            </header>

            {/* Map Area */}
            <div className="relative h-64 bg-gray-200">
                 <img src="https://placehold.co/400x260/EBF5FF/747474?text=Map+View" alt="Map" className="w-full h-full object-cover" />
                 {/* Store and Home markers */}
                 <div className="absolute top-8 left-6 text-center">
                     <div className="p-2 bg-white rounded-full shadow-lg">
                        <StoreIcon className="w-6 h-6 text-red-500" />
                     </div>
                     <p className="text-xs font-bold text-gray-700 mt-1">PetNest Store</p>
                 </div>
                 <div className="absolute bottom-8 right-6 text-center">
                     <div className="p-2 bg-white rounded-full shadow-lg">
                        <MapHomeIcon className="w-6 h-6 text-green-600" />
                     </div>
                     <p className="text-xs font-bold text-gray-700 mt-1">Your Home</p>
                 </div>
                 
                 {/* Delivery Path & Agent */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 64" preserveAspectRatio="none">
                    <path d="M22 20 Q 50 20 50 40 T 78 44" stroke="#4F46E5" strokeWidth="1.5" strokeDasharray="4 2" fill="none" />
                </svg>
                
                {currentStatusIndex >= 2 && (
                    <motion.div
                      className="absolute"
                      style={{ top: '30%', left: '20%' }}
                      initial={{ offsetDistance: '0%' }}
                      animate={{ offsetDistance: `${(currentStatusIndex - 1) * 50}%` }}
                      transition={{ duration: 5, ease: "linear" }}
                      // This style sets the motion path for the animation
                      // Based on the same SVG path d attribute
                      // framer-motion path requires commas
                      // 'M22,20 Q50,20 50,40 T78,44'
                    >
                         <div className="p-1.5 bg-indigo-600 rounded-full shadow-xl ring-4 ring-white">
                            <BikeIcon className="w-5 h-5 text-white" />
                         </div>
                    </motion.div>
                )}
            </div>

            <div className="flex-grow overflow-y-auto p-4 space-y-4">
                {/* ETA and Delivery Agent */}
                <div className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
                    <div>
                        <p className="text-sm text-gray-500">Arriving in</p>
                        <p className="text-2xl font-bold text-blue-600">{eta} Mins</p>
                    </div>
                     <div className="flex items-center -space-x-2">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" className="w-12 h-12 rounded-full object-cover ring-2 ring-white" />
                        <div className="bg-white pl-4 pr-2 py-1 rounded-r-full shadow">
                             <p className="font-bold text-sm text-gray-800">Ravi Kumar</p>
                             <button className="flex items-center gap-1 text-xs font-semibold text-green-600">
                                <PhoneIcon className="w-3 h-3" /> Call
                             </button>
                        </div>
                     </div>
                </div>

                {/* Order Status Stepper */}
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    {statuses.map((status, index) => (
                        <div key={status.name} className="flex">
                            <div className="flex flex-col items-center mr-4">
                                <motion.div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2
                                        ${index <= currentStatusIndex ? 'bg-green-500 border-green-500' : 'bg-gray-200 border-gray-200'}`}
                                    animate={{ scale: index === currentStatusIndex ? [1, 1.2, 1] : 1 }}
                                    transition={{ duration: 0.5, repeat: index === currentStatusIndex ? Infinity : 0 }}
                                >
                                    <CheckCircleIcon className={`w-5 h-5 ${index <= currentStatusIndex ? 'text-white' : 'text-gray-400'}`} />
                                </motion.div>
                                {index < statuses.length - 1 && (
                                    <div className={`w-0.5 flex-grow ${index < currentStatusIndex ? 'bg-green-500' : 'bg-gray-200'}`} />
                                )}
                            </div>
                            <div>
                                <p className={`font-bold ${index <= currentStatusIndex ? 'text-gray-800' : 'text-gray-400'}`}>{status.name}</p>
                                <p className="text-sm text-gray-500">{status.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="p-4 bg-white border-t-2 border-gray-100">
                 <button className="w-full bg-gray-200 text-gray-800 font-bold py-4 rounded-xl text-lg">
                    Need Help?
                </button>
            </div>
        </div>
    );
};

export default OrderTrackingScreen;