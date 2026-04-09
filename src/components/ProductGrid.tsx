import { useState, useMemo } from 'react';
import { Category, MetalType, Product } from '../types';
import ProductCard from './ProductCard';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, Search as SearchIcon, ChevronDown, ChevronUp } from 'lucide-react';
import { useGoldRates } from '../hooks/useGoldRates';
import { calculateProductPrice } from '../lib/priceUtils';
import { cn } from '../lib/utils';

interface ProductGridProps {
  products: Product[];
  onView3D: (product: Product) => void;
  onTryOn: (product: Product) => void;
}

export default function ProductGrid({ products, onView3D, onTryOn }: ProductGridProps) {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMetal, setSelectedMetal] = useState<MetalType | 'All'>('All');
  const [showFilters, setShowFilters] = useState(false);
  
  const { rates } = useGoldRates();

  const categories: (Category | 'All')[] = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bangles'];
  const metals: (MetalType | 'All')[] = ['All', 'Gold', 'Silver', 'Platinum'];

  // Calculate prices once for filtering
  const productsWithPrices = useMemo(() => {
    return products.map(p => ({
      ...p,
      calculatedPrice: calculateProductPrice(p, rates)
    }));
  }, [products, rates]);

  const maxPossiblePrice = useMemo(() => {
    return Math.max(...productsWithPrices.map(p => p.calculatedPrice), 1000000);
  }, [productsWithPrices]);

  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxPossiblePrice]);

  const filteredProducts = productsWithPrices.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesMetal = selectedMetal === 'All' || p.metal === selectedMetal;
    const matchesPrice = p.calculatedPrice >= priceRange[0] && p.calculatedPrice <= priceRange[1];
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesMetal && matchesPrice && matchesSearch;
  });

  return (
    <section id="collection" className="py-24 px-6 md:px-20 bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif text-zinc-900 dark:text-white mb-4">Our Collection</h2>
            <p className="text-zinc-500 dark:text-white/40 max-w-md">
              Explore our hand-picked selection of premium jewellery pieces, each telling a unique story of luxury.
            </p>
          </div>

          <div className="flex flex-col gap-6 w-full lg:w-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 sm:w-80">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-white/30" size={18} />
                <input 
                  type="text" 
                  placeholder="Search by name or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-full py-3 pl-12 pr-6 text-zinc-900 dark:text-white w-full focus:border-gold-500 outline-none transition-all"
                />
              </div>
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "flex items-center justify-center gap-2 px-6 py-3 rounded-full border transition-all font-bold text-xs uppercase tracking-widest",
                  showFilters 
                    ? "bg-gold-600 border-gold-600 text-black" 
                    : "bg-zinc-100 dark:bg-white/5 border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white hover:bg-zinc-200 dark:hover:bg-white/10"
                )}
              >
                <Filter size={16} />
                Filters
                {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300",
                    activeCategory === cat 
                      ? 'bg-gold-600 text-black' 
                      : 'bg-zinc-100 dark:bg-white/5 text-zinc-500 dark:text-white/60 hover:bg-zinc-200 dark:hover:bg-white/10'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Advanced Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-[2rem] p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Metal Filter */}
                <div>
                  <h3 className="text-zinc-900 dark:text-white text-xs uppercase tracking-widest font-bold mb-6 flex items-center gap-2">
                    <div className="w-1 h-1 bg-gold-500 rounded-full" />
                    Select Metal
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {metals.map(metal => (
                      <button
                        key={metal}
                        onClick={() => setSelectedMetal(metal)}
                        className={cn(
                          "px-6 py-3 rounded-2xl text-xs font-bold transition-all border",
                          selectedMetal === metal
                            ? "bg-gold-500/10 border-gold-500 text-gold-500 shadow-[0_0_15px_rgba(255,215,0,0.1)]"
                            : "bg-white dark:bg-black/20 border-zinc-200 dark:border-white/5 text-zinc-400 dark:text-white/40 hover:border-gold-500/50"
                        )}
                      >
                        {metal}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range Slider */}
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-zinc-900 dark:text-white text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                      <div className="w-1 h-1 bg-gold-500 rounded-full" />
                      Price Range
                    </h3>
                    <div className="text-gold-500 font-mono text-sm">
                      ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
                    </div>
                  </div>
                  <div className="px-2">
                    <input 
                      type="range" 
                      min={0} 
                      max={maxPossiblePrice} 
                      step={5000}
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-1.5 bg-zinc-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-gold-500"
                    />
                    <div className="flex justify-between mt-4 text-[10px] text-zinc-400 dark:text-white/20 uppercase tracking-widest font-bold">
                      <span>₹0</span>
                      <span>₹{maxPossiblePrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onView3D={onView3D}
                onTryOn={onTryOn}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-500 dark:text-white/40 text-xl">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
}
