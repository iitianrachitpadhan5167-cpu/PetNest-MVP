
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PlusIcon, MinusIcon } from '../components/icons';

const CartScreen: React.FC = () => {
  const { cartItems, getCartTotal, clearCart, updateItemQuantity, getCartItemCount } = useCart();
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    navigate('/app/order-summary');
  };

  const deliveryFee = 29;
  const platformFee = 6;
  const total = getCartTotal();
  const grandTotal = total + deliveryFee + platformFee;

  return (
    <div className="flex flex-col h-full bg-white">
      <header className="flex justify-between items-center p-4 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-800">Your Cart ({getCartItemCount()})</h1>
        <button onClick={() => navigate(-1)} className="font-semibold text-gray-600">Close</button>
      </header>
      
      {cartItems.length === 0 ? (
        <div className="flex-grow flex flex-col justify-center items-center text-center p-6">
          <h2 className="text-xl font-semibold text-gray-700">Your cart is empty</h2>
          <button onClick={() => navigate('/app/shop')} className="mt-6 bg-blue-600 text-white font-bold py-3 px-6 rounded-2xl">
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="flex-grow p-4 space-y-4 overflow-y-auto bg-gray-50">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center bg-white p-3 rounded-xl">
                 <div className={`w-16 h-16 rounded-lg flex items-center justify-center mr-4 ${item.category === 'Food & Treats' ? 'bg-orange-100' : 'bg-cyan-100'}`}>
                    <span className={`font-bold text-sm ${item.category === 'Food & Treats' ? 'text-orange-500' : 'text-cyan-600'}`}>{item.name.split(' ')[0]}</span>
                </div>
                <div className="flex-grow">
                  <p className="font-bold text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.weight}</p>
                  <p className="font-semibold text-gray-800 mt-1">₹{item.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center space-x-2 bg-blue-500 text-white rounded-lg">
                    <button onClick={() => updateItemQuantity(item.id, item.quantity - 1)} className="p-1.5"><MinusIcon className="w-4 h-4" /></button>
                    <span className="font-bold text-sm min-w-[20px] text-center">{item.quantity}</span>
                    <button onClick={() => updateItemQuantity(item.id, item.quantity + 1)} className="p-1.5"><PlusIcon className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-white border-t-2 border-gray-100">
            <h3 className="font-bold text-lg mb-3">Bill Details</h3>
            <div className="space-y-2 text-gray-600">
                <div className="flex justify-between"><span>Item Total</span><span>₹{total.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Delivery Fee</span><span>₹{deliveryFee.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Platform Fee</span><span>₹{platformFee.toFixed(2)}</span></div>
            </div>
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
              <span className="text-lg font-bold">To Pay</span>
              <span className="text-xl font-bold text-gray-900">₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="p-4 bg-white border-t-2 border-gray-100">
            <button
              onClick={handlePlaceOrder}
              className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl text-lg"
            >
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartScreen;