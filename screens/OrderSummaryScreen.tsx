
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CheckoutStepper from '../components/CheckoutStepper';
import { ArrowLeftIcon } from '../components/icons';

const OrderSummaryScreen: React.FC = () => {
    const { cartItems, getCartTotal } = useCart();
    const navigate = useNavigate();

    const deliveryFee = 29;
    const platformFee = 6;
    const total = getCartTotal();
    const grandTotal = total + deliveryFee + platformFee;

    if (cartItems.length === 0 && window.location.hash.includes('order-summary')) {
        // Redirect to cart if it becomes empty while on this screen
        navigate('/app/cart', { replace: true });
        return null;
    }

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="flex items-center p-4 bg-white border-b border-gray-200 sticky top-0 z-10">
                <button onClick={() => navigate(-1)} className="mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Order Summary</h1>
            </header>
            
            <CheckoutStepper currentStep={2} />

            <div className="flex-grow overflow-y-auto p-4 space-y-4">
                {/* Delivery Address Section */}
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold text-gray-800">Deliver to:</h3>
                        <button className="border border-gray-300 text-blue-600 font-semibold px-4 py-1 rounded-lg text-sm">Change</button>
                    </div>
                    <div className="mt-2 text-gray-600 text-sm">
                        <p className="font-bold">Rachit Kumar Padhan <span className="ml-2 bg-gray-100 text-gray-600 text-xs font-semibold px-2 py-0.5 rounded">HOME</span></p>
                        <p>Kendumundi Road, Northern Division</p>
                        <p>Dhanbad, Jharkhand - 703832</p>
                    </div>
                </div>

                {/* Items in Cart Section */}
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    {cartItems.map((item, index) => (
                        <div key={item.id} className={`flex items-start ${index < cartItems.length - 1 ? 'pb-4 mb-4 border-b' : ''}`}>
                            <div className={`w-16 h-16 rounded-lg flex items-center justify-center mr-4 bg-gray-100`}>
                                <span className="font-bold text-gray-500 text-sm">{item.name.split(' ')[0]}</span>
                            </div>
                            <div className="flex-grow">
                                <p className="font-semibold text-gray-800">{item.name}</p>
                                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                            </div>
                            <p className="font-semibold text-gray-800">₹{(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                    ))}
                </div>

                {/* Price Details Section */}
                 <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h3 className="font-bold text-lg mb-3">Price Details</h3>
                    <div className="space-y-2 text-gray-600">
                        <div className="flex justify-between"><span>Price ({cartItems.length} items)</span><span>₹{total.toFixed(2)}</span></div>
                        <div className="flex justify-between"><span>Delivery Fee</span><span>₹{deliveryFee.toFixed(2)}</span></div>
                        <div className="flex justify-between"><span>Platform Fee</span><span>₹{platformFee.toFixed(2)}</span></div>
                    </div>
                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
                        <span className="text-lg font-bold">Total Amount</span>
                        <span className="text-xl font-bold text-gray-900">₹{grandTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-white border-t-2 border-gray-100 sticky bottom-0">
                <div className="flex justify-between items-center">
                     <div>
                        <p className="text-gray-500 text-sm -mb-1">Amount Payable</p>
                        <p className="text-2xl font-bold">₹{grandTotal.toFixed(2)}</p>
                     </div>
                    <button
                        onClick={() => navigate('/app/payment')}
                        className="w-1/2 bg-yellow-500 text-black font-bold py-4 rounded-xl text-lg shadow-lg shadow-yellow-500/30"
                    >
                        Continue
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderSummaryScreen;
