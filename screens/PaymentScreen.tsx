
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeftIcon, CreditCardIcon, CashIcon } from '../components/icons';

// Simple radio button component for styling
const RadioInput = ({ id, name, value, checked, onChange, children }: any) => (
    <label htmlFor={id} className="flex items-center p-4 cursor-pointer hover:bg-gray-50">
        <input type="radio" id={id} name={name} value={value} checked={checked} onChange={onChange} className="w-5 h-5 text-blue-600 focus:ring-blue-500" />
        <span className="ml-4 flex-grow">{children}</span>
    </label>
);


const PaymentScreen: React.FC = () => {
    const { clearCart } = useCart();
    const navigate = useNavigate();
    const location = useLocation();
    const [selectedMethod, setSelectedMethod] = useState('gpay');
    const [isProcessing, setIsProcessing] = useState(false);
    
    const { total: baseTotal, checkoutType } = location.state || { total: 0, checkoutType: 'cart' };
    const codCharge = selectedMethod === 'cod' ? 9 : 0;
    const finalTotal = baseTotal + codCharge;
    
    const handlePlaceOrder = () => {
        const isServiceBooking = checkoutType === 'service';
        const isPetBooking = checkoutType === 'pet_booking';

        const finalize = () => {
            if (isServiceBooking) {
                navigate('/app/home', { replace: true, state: { bookingSuccess: true } });
            } else if (isPetBooking) {
                navigate('/app/home', { replace: true, state: { petBookingSuccess: true } });
            } else {
                // Navigate to tracking for products/pets
                const orderId = 'PN' + Math.floor(Math.random() * 90000) + 10000;
                clearCart();
                navigate(`/app/tracking/${orderId}`, { replace: true });
            }
        };

        if (selectedMethod !== 'cod') {
            setIsProcessing(true);
            setTimeout(() => {
                finalize();
            }, 2500); // Simulate payment processing
        } else {
            finalize();
        }
    };

    return (
        <div className="flex flex-col h-full bg-gray-100">
            <header className="flex items-center p-4 bg-white border-b border-gray-200">
                <button onClick={() => navigate(-1)} className="mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Step 3 of 3 - Payments</h1>
            </header>

            <div className="flex-grow overflow-y-auto">
                <div className="p-4 bg-white border-b">
                     <div className="flex justify-between items-center">
                        <span className="text-lg font-bold">Total Amount</span>
                        <span className="text-xl font-bold text-blue-600">₹{finalTotal.toFixed(2)}</span>
                    </div>
                </div>

                {/* Payment Options */}
                <div className="p-4 space-y-4">
                    {/* UPI Section */}
                    <div className="bg-white rounded-xl overflow-hidden shadow-sm">
                        <div className="p-4 border-b font-bold text-gray-800">UPI</div>
                        <div className="divide-y divide-gray-100">
                           <RadioInput id="gpay" name="payment" value="gpay" checked={selectedMethod === 'gpay'} onChange={(e) => setSelectedMethod(e.target.value)}>
                                <span className="font-semibold text-gray-800">Google Pay</span>
                           </RadioInput>
                           <RadioInput id="phonepe" name="payment" value="phonepe" checked={selectedMethod === 'phonepe'} onChange={(e) => setSelectedMethod(e.target.value)}>
                                <span className="font-semibold text-gray-800">PhonePe</span>
                           </RadioInput>
                           <RadioInput id="other_upi" name="payment" value="other_upi" checked={selectedMethod === 'other_upi'} onChange={(e) => setSelectedMethod(e.target.value)}>
                                <span className="font-semibold text-gray-800">Add new UPI ID</span>
                           </RadioInput>
                        </div>
                    </div>

                    {/* Cards Section */}
                    <div className="bg-white rounded-xl overflow-hidden shadow-sm">
                         <RadioInput id="cards" name="payment" value="cards" checked={selectedMethod === 'cards'} onChange={(e) => setSelectedMethod(e.target.value)}>
                            <div className="flex items-center">
                                <CreditCardIcon className="w-6 h-6 text-gray-500 mr-3" />
                                <span className="font-semibold text-gray-800">Credit / Debit / ATM Card</span>
                            </div>
                        </RadioInput>
                    </div>

                    {/* COD Section is only available for product orders */}
                    {checkoutType === 'cart' && (
                        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
                             <RadioInput id="cod" name="payment" value="cod" checked={selectedMethod === 'cod'} onChange={(e) => setSelectedMethod(e.target.value)}>
                                 <div className="flex items-center">
                                    <CashIcon className="w-6 h-6 text-gray-500 mr-3" />
                                    <div>
                                        <p className="font-semibold text-gray-800">Cash on Delivery</p>
                                        {codCharge > 0 && <p className="text-xs text-orange-600">A fee of ₹{codCharge} will be charged</p>}
                                    </div>
                                 </div>
                            </RadioInput>
                        </div>
                    )}
                </div>
            </div>
            
            <div className="p-4 bg-white border-t-2 border-gray-100">
                <button
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="w-full bg-yellow-500 text-black font-bold py-4 rounded-xl text-lg disabled:bg-gray-400 disabled:cursor-wait shadow-lg shadow-yellow-500/30 flex items-center justify-center"
                >
                    {isProcessing ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing Payment...
                        </>
                    ) : (
                        selectedMethod === 'cod' ? 'Place Order' : `Pay ₹${finalTotal.toFixed(2)}`
                    )}
                </button>
            </div>
        </div>
    );
};

export default PaymentScreen;