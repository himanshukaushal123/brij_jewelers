import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, Share2, Info, QrCode as QrIcon, Scale } from 'lucide-react';
import { Product } from '../types';
import { cn } from '../lib/utils';
import { Canvas } from '@react-three/fiber';
import { PresentationControls, Stage, Environment } from '@react-three/drei';
import JewelleryModel from './3D/JewelleryModel';
import QRCode from 'react-qr-code';
import { useState } from 'react';
import { useGoldRates } from '../hooks/useGoldRates';
import { calculateProductPriceBreakup } from '../lib/priceUtils';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [showQR, setShowQR] = useState(false);
  const [viewMode, setViewMode] = useState<'image' | '3d'>('image');
  const { rates, isLive, error } = useGoldRates();

  if (!product) return null;

  const breakup = calculateProductPriceBreakup(product, rates);

  const materialProps = {
    color: product.metal === 'Gold' ? '#FFD700' : product.metal === 'Silver' ? '#C0C0C0' : '#E5E4E2',
    metalness: 1,
    roughness: product.metal === 'Silver' ? 0.05 : 0.1,
    envMapIntensity: 2.5,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    reflectivity: 1,
    transmission: 0,
    thickness: 0,
    ior: product.metal === 'Gold' ? 1.5 : 1.45,
    dispersion: 0,
    sheen: 0.5,
    sheenRoughness: 0.2,
    sheenColor: '#ffffff'
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/80 dark:bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
    >
      <div className="relative w-full max-w-5xl bg-white dark:bg-zinc-900 rounded-[2rem] overflow-hidden border border-zinc-200 dark:border-white/10 shadow-2xl flex flex-col md:flex-row h-[90vh] md:h-[600px] transition-colors duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2 bg-black/10 dark:bg-black/50 hover:bg-zinc-200 dark:hover:bg-white text-zinc-900 dark:text-white dark:hover:text-black rounded-full transition-all"
        >
          <X size={24} />
        </button>

        {/* Media Area */}
        <div className="flex-1 bg-black relative group overflow-hidden">
          <AnimatePresence mode="wait">
            {viewMode === '3d' ? (
              <motion.div
                key="3d"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full"
              >
                <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
                  <ambientLight intensity={0.5} />
                  <PresentationControls
                    global
                    rotation={[0, 0.3, 0]}
                    polar={[-Math.PI / 3, Math.PI / 3]}
                    azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
                  >
                    <Stage environment="city" intensity={0.6}>
                      <JewelleryModel category={product.category} materialProps={materialProps} />
                    </Stage>
                  </PresentationControls>
                  <Environment preset="city" />
                </Canvas>
                <div className="absolute bottom-6 left-6 text-zinc-400 dark:text-white/40 text-[10px] uppercase tracking-widest flex items-center gap-2">
                  <Info size={12} />
                  Drag to rotate • Scroll to zoom
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="image"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full p-8 md:p-12 flex items-center justify-center bg-zinc-100 dark:bg-zinc-950"
              >
                <motion.div
                  whileHover={{ rotateY: 10, rotateX: -5, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-zinc-200 dark:border-white/10"
                  style={{ perspective: 1000 }}
                >
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 dark:from-black/20 to-transparent pointer-events-none" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* View Toggle */}
          <div className="absolute top-6 left-6 flex gap-2 z-20">
            <button 
              onClick={() => setViewMode('image')}
              className={cn(
                "px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all flex items-center gap-2",
                viewMode === 'image' 
                  ? "bg-gold-500 text-black shadow-[0_0_15px_rgba(255,215,0,0.3)]" 
                  : "bg-white/50 dark:bg-black/50 text-zinc-900 dark:text-white/60 hover:bg-white/70 dark:hover:bg-black/70 backdrop-blur-md border border-zinc-200 dark:border-transparent"
              )}
            >
              Real Image
            </button>
            <button 
              onClick={() => setViewMode('3d')}
              className={cn(
                "px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all flex items-center gap-2",
                viewMode === '3d' 
                  ? "bg-gold-500 text-black shadow-[0_0_15px_rgba(255,215,0,0.3)]" 
                  : "bg-white/50 dark:bg-black/50 text-zinc-900 dark:text-white/60 hover:bg-white/70 dark:hover:bg-black/70 backdrop-blur-md border border-zinc-200 dark:border-transparent"
              )}
            >
              Interactive 3D
            </button>
          </div>

          {viewMode === '3d' && (
            <div className="absolute bottom-6 left-6 text-zinc-400 dark:text-white/40 text-[10px] uppercase tracking-widest flex flex-col gap-1 pointer-events-none">
              <div className="flex items-center gap-2">
                <Info size={12} />
                Drag to rotate • Scroll to zoom
              </div>
              <div className="text-gold-500/60 font-medium italic lowercase">
                * Stylized digital representation
              </div>
            </div>
          )}
        </div>

        {/* Details Area */}
        <div className="flex-1 p-8 md:p-12 overflow-y-auto bg-white dark:bg-zinc-900 border-l border-zinc-200 dark:border-white/5">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-gold-500/10 text-gold-500 text-[10px] uppercase tracking-widest font-bold rounded-full border border-gold-500/20">
                {product.category}
              </span>
              <span className="px-3 py-1 bg-zinc-100 dark:bg-white/5 text-zinc-500 dark:text-white/60 text-[10px] uppercase tracking-widest font-bold rounded-full border border-zinc-200 dark:border-white/10">
                {product.metal}
              </span>
              {product.purity && (
                <span className="px-3 py-1 bg-gold-500/5 dark:bg-white/5 text-gold-600 dark:text-gold-400 text-[10px] uppercase tracking-widest font-bold rounded-full border border-gold-500/20">
                  {product.purity}
                </span>
              )}
            </div>
            <h2 className="text-4xl font-serif text-zinc-900 dark:text-white mb-4">{product.name}</h2>
            
            {/* Price Breakup Card */}
            <div className="bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-3xl p-6 mb-8">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <div className="text-[10px] text-zinc-400 dark:text-white/40 uppercase tracking-widest mb-1">Total Price (Incl. GST)</div>
                  <div className="text-4xl font-bold text-gold-500">₹{breakup.total.toLocaleString()}</div>
                </div>
                <div className="text-right">
                  <div className={cn(
                    "text-[10px] uppercase tracking-widest font-black flex items-center justify-end gap-2",
                    isLive ? "text-gold-500" : "text-red-500"
                  )}>
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      isLive ? "bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-red-500"
                    )} />
                    {error ? 'Rate Error' : (isLive ? 'Live Market Rate' : 'Estimated Rate')}
                  </div>
                  <div className="text-[10px] text-zinc-400 dark:text-white/40 mt-1 font-medium">
                    {error ? 'Using secure fallback' : `Updated ${new Date(rates.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-zinc-200 dark:border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500 dark:text-white/40">Net Gold Weight</span>
                  <span className="text-zinc-900 dark:text-white font-medium">{breakup.netGoldWeight}g ({breakup.purity})</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500 dark:text-white/40">Gold Price</span>
                  <span className="text-zinc-900 dark:text-white font-medium">₹{breakup.goldPrice.toLocaleString()}</span>
                </div>
                {breakup.diamondAmount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500 dark:text-white/40">Diamond/Stone Amount</span>
                    <span className="text-zinc-900 dark:text-white font-medium">₹{breakup.diamondAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500 dark:text-white/40">Making Charges</span>
                  <span className="text-zinc-900 dark:text-white font-medium">₹{breakup.makingCharges.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-zinc-100 dark:border-white/5">
                  <span className="text-zinc-500 dark:text-white/40">GST (3%)</span>
                  <span className="text-zinc-900 dark:text-white font-medium">₹{breakup.gst.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <p className="text-zinc-600 dark:text-white/60 leading-relaxed mb-8">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 bg-zinc-50 dark:bg-white/5 rounded-2xl border border-zinc-100 dark:border-white/5">
              <div className="text-zinc-400 dark:text-white/40 text-[10px] uppercase tracking-widest mb-1">Product ID</div>
              <div className="text-zinc-900 dark:text-white font-mono">{product.id}</div>
            </div>
            <div className="p-4 bg-zinc-50 dark:bg-white/5 rounded-2xl border border-zinc-100 dark:border-white/5">
              <div className="text-zinc-400 dark:text-white/40 text-[10px] uppercase tracking-widest mb-1">Weight</div>
              <div className="text-zinc-900 dark:text-white flex items-center gap-2">
                <Scale size={14} className="text-gold-500" />
                {product.weight ? `${product.weight}g` : 'N/A'}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button 
              onClick={() => window.open(`https://wa.me/919935365783?text=Hi, I’m interested in ${product.name} (ID: ${product.id}) from Brij Jewellers.%0A%0APrice Breakup:%0AGold (${breakup.purity}): ₹${breakup.goldPrice.toLocaleString()}%0AMaking: ₹${breakup.makingCharges.toLocaleString()}%0ADiamond: ₹${breakup.diamondAmount.toLocaleString()}%0AGST (3%): ₹${breakup.gst.toLocaleString()}%0A%0ATotal: ₹${breakup.total.toLocaleString()}`, '_blank')}
              className="w-full bg-gold-600 hover:bg-gold-500 text-black py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Enquire on WhatsApp
            </button>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowQR(!showQR)}
                className="flex-1 flex items-center justify-center gap-2 border border-zinc-300 dark:border-white/20 hover:border-zinc-900 dark:hover:border-white text-zinc-900 dark:text-white py-4 rounded-2xl font-bold transition-all"
              >
                <QrIcon size={20} />
                {showQR ? 'Hide QR' : 'Show QR'}
              </button>
              <button className="p-4 border border-zinc-300 dark:border-white/20 hover:border-zinc-900 dark:hover:border-white text-zinc-900 dark:text-white rounded-2xl transition-all">
                <Share2 size={20} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showQR && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-8 flex flex-col items-center gap-4 p-6 bg-white rounded-3xl"
              >
                <QRCode value={product.barcode} size={150} />
                <div className="text-black text-[10px] font-mono font-bold tracking-widest">
                  {product.barcode}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
