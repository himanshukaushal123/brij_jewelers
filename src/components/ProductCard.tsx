import { motion } from 'motion/react';
import { Product } from '../types';
import { Phone, Maximize2, Camera, Scale } from 'lucide-react';
import { cn } from '../lib/utils';
import { useGoldRates } from '../hooks/useGoldRates';
import { calculateProductPriceBreakup } from '../lib/priceUtils';

interface ProductCardProps {
  product: Product;
  onView3D: (product: Product) => void;
  onTryOn: (product: Product) => void;
}

export default function ProductCard({ product, onView3D, onTryOn }: ProductCardProps) {
  const { rates, isLive, error } = useGoldRates();
  const breakup = calculateProductPriceBreakup(product, rates);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -10 }}
      onClick={() => onView3D(product)}
      className="group relative bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className="aspect-square overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onView3D(product);
            }}
            className="p-3 bg-white text-black rounded-full hover:bg-gold-500 transition-colors"
            title="3D View"
          >
            <Maximize2 size={20} />
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onTryOn(product);
            }}
            className="p-3 bg-gold-600 text-black rounded-full hover:bg-gold-500 transition-colors"
            title="Virtual Try-On"
          >
            <Camera size={20} />
          </button>
        </div>
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-gold-400 text-[10px] uppercase tracking-widest rounded-full border border-gold-500/30">
            {product.metal}
          </span>
          {product.weight && (
            <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-white/80 text-[10px] uppercase tracking-widest rounded-full border border-white/10 flex items-center gap-1">
              <Scale size={10} /> {product.weight}g
            </span>
          )}
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-serif text-zinc-900 dark:text-white group-hover:text-gold-400 transition-colors">
            {product.name}
          </h3>
          <div className="text-right">
            <span className="text-gold-500 font-bold block">
              ₹{breakup.total.toLocaleString()}
            </span>
            {product.purity && (
              <div className="flex items-center justify-end gap-1.5">
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  isLive ? "bg-green-500 animate-pulse" : "bg-red-500"
                )} />
                <span className={cn(
                  "text-[10px] uppercase tracking-tighter font-medium",
                  isLive ? "text-zinc-400 dark:text-white/40" : "text-red-400"
                )}>
                  {error ? 'Rate Error' : (isLive ? `Live ${product.purity}` : `Est. ${product.purity}`)}
                </span>
              </div>
            )}
          </div>
        </div>
        <p className="text-zinc-500 dark:text-white/40 text-sm mb-6 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between gap-4">
          <a 
            href={`https://wa.me/919935365783?text=Hi, I’m interested in ${product.name} (ID: ${product.id}) from Brij Jewellers.%0A%0APrice Breakup:%0AGold (${breakup.purity}): ₹${breakup.goldPrice.toLocaleString()}%0AMaking: ₹${breakup.makingCharges.toLocaleString()}%0ADiamond: ₹${breakup.diamondAmount.toLocaleString()}%0AGST (3%): ₹${breakup.gst.toLocaleString()}%0A%0ATotal: ₹${breakup.total.toLocaleString()}`}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 flex items-center justify-center gap-2 bg-zinc-100 dark:bg-white/10 hover:bg-gold-600 hover:text-black text-zinc-900 dark:text-white py-3 rounded-xl text-sm font-bold transition-all duration-300"
          >
            <Phone size={16} />
            Enquire
          </a>
          <div className="text-[10px] text-zinc-300 dark:text-white/20 font-mono">
            ID: {product.id}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
