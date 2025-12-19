import React, { useState, useMemo } from 'react';
import { MOCK_PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';

const ShopScreen: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Food & Treats', 'Pharmacy', 'Toys'];

  const displayedProducts = useMemo(() => {
    let products = MOCK_PRODUCTS.filter(p => p.category !== 'Pets');

    if (activeCategory !== 'All') {
      products = products.filter(p => p.category === activeCategory);
    }

    if (searchTerm.trim() !== '') {
      const lowercasedSearchTerm = searchTerm.toLowerCase();
      products = products.filter(product =>
        product.name.toLowerCase().includes(lowercasedSearchTerm) ||
        (product.description && product.description.toLowerCase().includes(lowercasedSearchTerm))
      );
    }
    
    return products;
  }, [activeCategory, searchTerm]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 bg-white sticky top-0 z-10">
         <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-100 border border-transparent rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
        <div className="flex space-x-3 overflow-x-auto pt-4 pb-1 -mx-4 px-4 scrollbar-hide">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${
                activeCategory === category ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      
      <div className="p-4 grid grid-cols-2 gap-4 flex-grow overflow-y-auto">
        {displayedProducts.length > 0 ? (
          displayedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-2 text-center text-gray-500 mt-10">
              <p>No products found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopScreen;