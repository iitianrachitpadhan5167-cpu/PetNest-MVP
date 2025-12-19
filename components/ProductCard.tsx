
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { ClockIcon, PlusIcon, MinusIcon, StarIcon, HeartIcon, VegIcon } from './icons';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
    const { cartItems, addToCart, updateItemQuantity } = useCart();
    const navigate = useNavigate();
    const cartItem = cartItems.find(item => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    const handleViewDetails = () => {
        navigate(`/app/product/${product.id}`);
    };
    
    const discount = product.mrp ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

    return (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col relative border border-gray-200 h-full">
            
            {/* Clickable Area for Details */}
            <div onClick={handleViewDetails} className="cursor-pointer flex-grow flex flex-col">
                {/* Image Container */}
                <div className="relative p-2 pt-4">
                    <img src={product.image} alt={product.name} className="w-full h-32 object-contain" />
                    {product.tags?.includes('Trending') && (
                        <div className="absolute top-0 left-0 bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-0.5 rounded-br-lg rounded-tl-lg">
                            Trending
                        </div>
                    )}
                </div>
                
                {/* Info container */}
                <div className="p-2 pt-0 flex-grow flex flex-col">
                    <div className="flex items-center gap-1.5 text-sm text-gray-700 font-medium">
                        <VegIcon className="w-4 h-4 text-green-600" />
                        <span>{product.weight}</span>
                    </div>
                    <h3 className="text-sm font-medium text-gray-800 leading-tight mt-1 line-clamp-2 flex-grow">{product.name}</h3>
                    {product.rating && (
                        <div className="flex items-center gap-1 mt-1.5">
                            <StarIcon className="w-4 h-4 text-yellow-500" />
                            <span className="text-xs text-gray-600 font-semibold">{product.rating}</span>
                             <span className="text-xs text-gray-500">({product.reviewCount})</span>
                        </div>
                    )}
                     <div className="flex items-center gap-1.5 text-gray-500 text-xs mt-2">
                        <ClockIcon className="w-3.5 h-3.5" />
                        <span>{product.deliveryTime} mins</span>
                    </div>
                    {/* Price section */}
                    <div className="mt-auto pt-2">
                        {discount > 0 && <p className="text-xs font-bold text-green-600">{discount}% OFF</p>}
                        <div className="flex items-baseline gap-1.5">
                            <p className="text-gray-900 font-bold text-base">₹{product.price}</p>
                            {product.mrp && <p className="text-xs text-gray-500 line-through">₹{product.mrp}</p>}
                        </div>
                        {product.unitPrice && <p className="text-xs text-gray-400 -mt-1">{product.unitPrice}</p>}
                    </div>
                </div>
            </div>

            {/* Non-Clickable Action Area */}
            <div className="absolute top-2 right-2 z-10">
                <button className="bg-white/70 backdrop-blur-sm p-1.5 rounded-full shadow-sm border border-gray-200"><HeartIcon className="w-5 h-5 text-gray-500 hover:text-red-500" /></button>
            </div>
            <div className="absolute bottom-2 right-2 z-10">
                {quantity === 0 ? (
                    <button 
                        onClick={() => addToCart(product)} 
                        className="border-2 border-green-500 bg-white text-green-600 font-bold px-5 py-1.5 rounded-lg text-sm text-center shadow-lg hover:bg-green-50"
                    >
                        ADD
                        {product.options && <span className="block text-[10px] font-normal leading-tight -mt-0.5">{product.options} options</span>}
                    </button>
                ) : (
                    <div className="flex items-center justify-center bg-green-600 text-white rounded-lg font-bold text-sm shadow-lg">
                        <button onClick={() => updateItemQuantity(product.id, quantity - 1)} className="p-2"><MinusIcon className="w-4 h-4" /></button>
                        <span className="px-3">{quantity}</span>
                        <button onClick={() => updateItemQuantity(product.id, quantity + 1)} className="p-2"><PlusIcon className="w-4 h-4" /></button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductCard;