import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../data';
import { useCart } from '../context/CartContext';
import { ArrowLeftIcon, PlusIcon, MinusIcon, ClockIcon } from '../components/icons';

const ProductDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { cartItems, addToCart, updateItemQuantity } = useCart();
  
  const product = MOCK_PRODUCTS.find(p => p.id === parseInt(id || ''));

  if (!product) {
    return (
      <div className="flex flex-col h-full items-center justify-center">
        <h2 className="text-xl font-bold">Product not found</h2>
        <button onClick={() => navigate('/app/shop')} className="mt-4 text-blue-600">
          Back to Shop
        </button>
      </div>
    );
  }
  
  const cartItem = cartItems.find(item => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className="flex flex-col h-full bg-white">
      <header className="absolute top-0 left-0 right-0 z-10 flex items-center p-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white/70 backdrop-blur-sm rounded-full">
          <ArrowLeftIcon className="w-6 h-6 text-gray-800" />
        </button>
      </header>

      <div className="flex-grow overflow-y-auto">
        <div className="w-full h-64 bg-orange-100 flex items-center justify-center">
            <span className="font-extrabold text-5xl text-orange-400">{product.brand}</span>
        </div>

        <div className="p-4">
            <div className="flex justify-between items-start">
                <h1 className="text-2xl font-bold text-gray-800">{product.name}</h1>
                <p className="text-2xl font-bold text-blue-600">₹{product.price}</p>
            </div>
            <div className="flex items-center gap-4 text-gray-500 mt-2">
                <span className="bg-gray-100 text-gray-700 text-sm font-semibold px-3 py-1 rounded-full">{product.weight}</span>
                <div className="flex items-center gap-1">
                    <ClockIcon className="w-4 h-4" />
                    <span className="text-sm">{product.deliveryTime} mins</span>
                 </div>
            </div>

            <div className="mt-6">
                <h3 className="font-bold text-gray-800">Description</h3>
                <p className="text-gray-600 mt-1">{product.description}</p>
            </div>
        </div>
      </div>

      <div className="p-4 border-t border-gray-200">
        {quantity === 0 ? (
          <button 
            onClick={() => addToCart(product)} 
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl text-lg"
          >
            Add to Cart
          </button>
        ) : (
          <div className="flex items-center justify-between">
            <span className="font-bold text-lg">In Cart</span>
            <div className="flex items-center justify-center bg-blue-600 text-white rounded-lg font-bold text-base">
              <button onClick={() => updateItemQuantity(product.id, quantity - 1)} className="p-3">
                <MinusIcon className="w-5 h-5" />
              </button>
              <span className="px-4">{quantity}</span>
              <button onClick={() => updateItemQuantity(product.id, quantity + 1)} className="p-3">
                <PlusIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailScreen;