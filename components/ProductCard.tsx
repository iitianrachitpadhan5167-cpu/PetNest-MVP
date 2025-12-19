
import React from 'react';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { ClockIcon, PlusIcon, MinusIcon } from './icons';

const categoryColors: { [key: string]: { bg: string; text: string } } = {
    'Food & Treats': { bg: 'bg-orange-100', text: 'text-orange-600' },
    'Toys': { bg: 'bg-cyan-100', text: 'text-cyan-600' },
    'Pharmacy': { bg: 'bg-green-100', text: 'text-green-600' },
    'Default': { bg: 'bg-gray-100', text: 'text-gray-600' },
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
    const { cartItems, addToCart, updateItemQuantity } = useCart();
    const cartItem = cartItems.find(item => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;
    
    const colors = categoryColors[product.category] || categoryColors['Default'];

    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col p-2.5 relative">
            <div className="absolute top-2 left-2 bg-gray-100 text-gray-700 text-xs font-semibold px-2 py-1 rounded-md">{product.weight}</div>

            <div className={`w-full h-24 rounded-lg flex items-center justify-center mt-8 mb-2 ${colors.bg}`}>
                <span className={`font-bold text-lg ${colors.text}`}>{product.brand}</span>
            </div>
            
            <div className="flex-grow flex flex-col">
                <h3 className="font-bold text-sm text-gray-800 leading-tight">{product.name}</h3>
                 <div className="flex items-center gap-1 text-gray-500 mt-1">
                    <ClockIcon className="w-3 h-3" />
                    <span className="text-xs">{product.deliveryTime} mins</span>
                 </div>
                <div className="flex justify-between items-center mt-3">
                    <p className="text-gray-900 font-bold text-lg">₹{product.price.toLocaleString()}</p>
                    {quantity === 0 ? (
                        <button onClick={() => addToCart(product)} className="border-2 border-blue-600 text-blue-600 font-bold px-5 py-1 rounded-lg hover:bg-blue-50 transition text-sm">
                            ADD
                        </button>
                    ) : (
                        <div className="flex items-center justify-center bg-blue-600 text-white rounded-lg font-bold text-sm">
                            <button onClick={() => updateItemQuantity(product.id, quantity - 1)} className="p-2">
                                <MinusIcon className="w-4 h-4" />
                            </button>
                            <span className="px-2">{quantity}</span>
                            <button onClick={() => updateItemQuantity(product.id, quantity + 1)} className="p-2">
                                <PlusIcon className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
