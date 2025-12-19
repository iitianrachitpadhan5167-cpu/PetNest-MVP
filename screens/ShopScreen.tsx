
import React, { useState, useMemo } from 'react';
import { MOCK_PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';
import { SearchIcon } from '../components/icons';
import type { Product } from '../types';

const ShopScreen: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const { categories, productsByCategory } = useMemo(() => {
    const products = MOCK_PRODUCTS.filter(p => p.category !== 'Pets');
    const categories = ['Food & Treats', 'Pharmacy', 'Toys'];
    const productsByCategory = categories.reduce((acc, category) => {
        acc[category] = products.filter(p => p.category === category);
        return acc;
    }, {} as Record<string, Product[]>);
    return { categories, productsByCategory };
  }, []);

  const searchResults = useMemo(() => {
      if (searchTerm.trim() === '') return [];
      const lowercasedSearchTerm = searchTerm.toLowerCase();
      return MOCK_PRODUCTS.filter(product =>
        product.category !== 'Pets' &&
        (product.name.toLowerCase().includes(lowercasedSearchTerm) ||
        (product.brand && product.brand.toLowerCase().includes(lowercasedSearchTerm)))
      );
  }, [searchTerm]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 bg-white sticky top-0 z-10 border-b border-gray-100">
         <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-100 border border-transparent rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
      </div>
      
      {searchTerm.trim() !== '' ? (
        <div className="p-4 grid grid-cols-2 gap-4 flex-grow overflow-y-auto">
          {searchResults.length > 0 ? (
            searchResults.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-2 text-center text-gray-500 mt-10">
                <p className="font-semibold">No products found for "{searchTerm}"</p>
                <p className="text-sm mt-1">Try searching for something else.</p>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-grow overflow-y-auto py-4 space-y-8">
            {categories.map(category => (
                productsByCategory[category].length > 0 && (
                  <div key={category}>
                    <h2 className="text-xl font-bold text-gray-800 px-4 mb-3">{category}</h2>
                    <div className="flex overflow-x-auto pb-4 pl-4 -mr-4 scrollbar-hide">
                      {productsByCategory[category].map(product => (
                        <div key={product.id} className="w-48 flex-shrink-0 mr-4">
                          <ProductCard product={product} />
                        </div>
                      ))}
                    </div>
                  </div>
                )
            ))}
        </div>
      )}
    </div>
  );
};

export default ShopScreen;
