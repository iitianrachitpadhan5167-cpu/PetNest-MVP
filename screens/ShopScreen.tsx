
import React, { useState, useMemo } from 'react';
import { MOCK_PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';
import { SearchIcon } from '../components/icons';

const categories = ['All', 'Food & Treats', 'Pharmacy', 'Toys'];

const ShopScreen: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const { shopProducts } = useMemo(() => {
    const products = MOCK_PRODUCTS.filter(p => p.category !== 'Pets');
    return { shopProducts: products };
  }, []);
  
  const searchSuggestions = useMemo(() => {
    if (searchTerm.length < 2) return [];
    const lowercasedTerm = searchTerm.toLowerCase();
    return shopProducts
      .filter(p => p.name.toLowerCase().includes(lowercasedTerm))
      .slice(0, 5);
  }, [searchTerm, shopProducts]);

  const filteredResults = useMemo(() => {
      let results = shopProducts;

      // Filter by active category
      if (activeCategory !== 'All') {
          results = results.filter(product => product.category === activeCategory);
      }

      // Filter by search term
      if (searchTerm.trim() !== '') {
          const lowercasedSearchTerm = searchTerm.toLowerCase();
          results = results.filter(product =>
            product.name.toLowerCase().includes(lowercasedSearchTerm) ||
            (product.brand && product.brand.toLowerCase().includes(lowercasedSearchTerm))
          );
      }
      
      return results;
  }, [searchTerm, activeCategory, shopProducts]);

  return (
    <div className="flex flex-col h-full">
      {/* Search Bar */}
      <div className="p-4 bg-white sticky top-0 z-10 border-b border-gray-100 flex-shrink-0">
         <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-100 border border-transparent rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
             {searchSuggestions.length > 0 && (
                <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-xl border z-20">
                    {searchSuggestions.map(p => (
                        <div key={p.id} onClick={() => { setSearchTerm(p.name); }}
                            className="p-3 cursor-pointer hover:bg-gray-100 border-b last:border-b-0">
                            {p.name}
                        </div>
                    ))}
                </div>
             )}
        </div>
      </div>
      
      {/* Main Content Area */}
      <div className="flex flex-grow overflow-hidden">
        {/* Vertical Filters */}
        <aside className="w-20 flex-shrink-0 bg-white overflow-y-auto">
            <nav className="flex flex-col p-2 space-y-1">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-2 py-3 text-sm font-bold rounded-lg text-center transition-colors duration-200 whitespace-pre-line ${
                            activeCategory === category 
                            ? 'bg-blue-600 text-white shadow-md' 
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                    >
                        {category.replace(' & ', ' &\n')}
                    </button>
                ))}
            </nav>
        </aside>

        {/* Product Grid */}
        <main className="flex-grow p-4 overflow-y-auto">
            {filteredResults.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                    {filteredResults.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
              <div className="col-span-2 text-center text-gray-500 mt-10 flex flex-col items-center">
                  <p className="font-semibold text-lg">No products found</p>
                  <p className="text-sm mt-1">Try a different category or search term.</p>
              </div>
            )}
        </main>
      </div>
    </div>
  );
};

export default ShopScreen;