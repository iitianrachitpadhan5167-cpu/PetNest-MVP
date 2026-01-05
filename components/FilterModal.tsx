
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StarIcon } from './icons';

type FilterState = {
    categories: string[];
    brands: string[];
    priceRange: number[];
    rating: number;
};

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  allBrands: string[];
  allCategories: string[];
}

const FilterModal: React.FC<FilterModalProps> = ({ isOpen, onClose, filters, setFilters, allBrands, allCategories }) => {
    const handleCategoryChange = (category: string) => {
        setFilters(prev => ({
            ...prev,
            categories: prev.categories.includes(category)
                ? prev.categories.filter(c => c !== category)
                : [...prev.categories, category]
        }));
    };

    const handleBrandChange = (brand: string) => {
        setFilters(prev => ({
            ...prev,
            brands: prev.brands.includes(brand)
                ? prev.brands.filter(b => b !== brand)
                : [...prev.brands, brand]
        }));
    };
    
    const handleRatingChange = (rating: number) => {
        setFilters(prev => ({ ...prev, rating }));
    };

    const clearFilters = () => {
        setFilters({ categories: [], brands: [], priceRange: [0, 5000], rating: 0 });
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 z-40"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="absolute bottom-0 left-0 right-0 h-[85%] bg-gray-50 rounded-t-2xl flex flex-col"
                        onClick={e => e.stopPropagation()}
                    >
                        <header className="p-4 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-sm">
                            <h2 className="text-xl font-bold">Filters</h2>
                            <button onClick={onClose} className="font-bold text-gray-600">Done</button>
                        </header>

                        <div className="flex-grow overflow-y-auto p-4 space-y-6">
                            {/* Category Filter */}
                            <div>
                                <h3 className="font-bold mb-2">Category</h3>
                                <div className="flex flex-wrap gap-2">
                                    {allCategories.map(cat => (
                                        <button key={cat} onClick={() => handleCategoryChange(cat)}
                                            className={`px-4 py-2 rounded-lg text-sm font-bold ${filters.categories.includes(cat) ? 'bg-blue-600 text-white' : 'bg-white border'}`}>
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>
                             {/* Rating Filter */}
                            <div>
                                <h3 className="font-bold mb-2">Rating</h3>
                                <div className="flex gap-2">
                                    {[4, 3, 2, 1].map(r => (
                                        <button key={r} onClick={() => handleRatingChange(r)}
                                            className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-bold ${filters.rating === r ? 'bg-blue-600 text-white' : 'bg-white border'}`}>
                                            {r} <StarIcon className="w-4 h-4 text-yellow-400" filled={filters.rating === r} />+
                                        </button>
                                    ))}
                                </div>
                            </div>
                            {/* Brand Filter */}
                            <div>
                                <h3 className="font-bold mb-2">Brand</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {allBrands.map(brand => (
                                        <label key={brand} className="flex items-center bg-white p-2 rounded-lg border">
                                            <input type="checkbox" checked={filters.brands.includes(brand)} onChange={() => handleBrandChange(brand)}
                                                className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500" />
                                            <span className="ml-2 text-sm">{brand}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <footer className="p-4 border-t border-gray-200 bg-white sticky bottom-0 flex gap-4">
                            <button onClick={clearFilters} className="flex-1 bg-gray-200 font-bold py-3 rounded-xl">Clear All</button>
                            <button onClick={onClose} className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl">Apply</button>
                        </footer>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FilterModal;