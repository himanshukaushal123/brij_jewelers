import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Camera, Upload, RotateCcw, ZoomIn, ZoomOut, Move } from 'lucide-react';
import { Product } from '../types';
import { cn } from '../lib/utils';

interface VirtualTryOnProps {
  product: Product | null;
  onClose: () => void;
}

export default function VirtualTryOn({ product, onClose }: VirtualTryOnProps) {
  const [mode, setMode] = useState<'camera' | 'upload' | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (mode === 'camera') {
      startCamera();
    }
    return () => stopCamera();
  }, [mode]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Please check permissions.");
      setMode(null);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setMode('upload');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    // Simple relative positioning logic
    // In a real app, we'd use bounding rects
    setPosition(prev => ({
      x: prev.x + (e as any).movementX || 0,
      y: prev.y + (e as any).movementY || 0
    }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  if (!product) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/80 dark:bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
    >
      <div className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 shadow-2xl transition-colors duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2 bg-black/10 dark:bg-black/50 hover:bg-zinc-200 dark:hover:bg-white text-zinc-900 dark:text-white dark:hover:text-black rounded-full transition-all"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col md:flex-row h-[600px]">
          {/* Main Viewport */}
          <div className="flex-[2] bg-black relative overflow-hidden flex items-center justify-center">
            {!mode ? (
              <div className="flex flex-col items-center gap-8 p-12 text-center">
                <div className="w-20 h-20 bg-gold-500/10 dark:bg-gold-500/20 rounded-full flex items-center justify-center text-gold-500">
                  <Camera size={40} />
                </div>
                <div>
                  <h2 className="text-3xl font-serif text-zinc-900 dark:text-white mb-2">Virtual Try-On</h2>
                  <p className="text-zinc-500 dark:text-white/40">See how the {product.name} looks on you.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
                  <button 
                    onClick={() => setMode('camera')}
                    className="flex-1 flex items-center justify-center gap-2 bg-gold-600 hover:bg-gold-500 text-black py-4 rounded-2xl font-bold transition-all"
                  >
                    <Camera size={20} />
                    Use Camera
                  </button>
                  <label className="flex-1 flex items-center justify-center gap-2 border border-zinc-300 dark:border-white/20 hover:border-zinc-900 dark:hover:border-white text-zinc-900 dark:text-white py-4 rounded-2xl font-bold cursor-pointer transition-all">
                    <Upload size={20} />
                    Upload Photo
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                  </label>
                </div>
              </div>
            ) : (
              <div className="relative w-full h-full flex items-center justify-center bg-zinc-100 dark:bg-black">
                {mode === 'camera' ? (
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    className="w-full h-full object-cover scale-x-[-1]"
                  />
                ) : (
                  <img src={image!} className="w-full h-full object-contain" />
                )}

                {/* Jewellery Overlay */}
                <motion.div
                  drag
                  dragMomentum={false}
                  style={{ 
                    scale,
                    x: position.x,
                    y: position.y,
                  }}
                  className="absolute z-10 cursor-move"
                >
                  <img 
                    src={product.image} 
                    alt="Jewellery Overlay"
                    className="w-32 h-32 object-contain drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/60 backdrop-blur-md p-3 rounded-2xl border border-white/10">
                  <button onClick={() => setScale(s => Math.max(0.5, s - 0.1))} className="p-2 hover:text-gold-500"><ZoomOut size={20} /></button>
                  <span className="text-white text-xs font-bold w-12 text-center">{Math.round(scale * 100)}%</span>
                  <button onClick={() => setScale(s => Math.min(3, s + 0.1))} className="p-2 hover:text-gold-500"><ZoomIn size={20} /></button>
                  <div className="w-px h-4 bg-white/20 mx-2" />
                  <button onClick={() => { setScale(1); setPosition({ x: 0, y: 0 }); }} className="p-2 hover:text-gold-500"><RotateCcw size={20} /></button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Info */}
          <div className="flex-1 p-8 bg-white dark:bg-zinc-900 border-l border-zinc-200 dark:border-white/5 flex flex-col">
            <div className="mb-8">
              <span className="text-gold-500 text-[10px] uppercase tracking-widest font-bold mb-2 block">Now Trying</span>
              <h3 className="text-2xl font-serif text-zinc-900 dark:text-white mb-2">{product.name}</h3>
              <p className="text-zinc-500 dark:text-white/40 text-sm">{product.category} • {product.metal}</p>
            </div>

            <div className="space-y-6 flex-1">
              <div className="p-4 bg-zinc-50 dark:bg-white/5 rounded-2xl border border-zinc-100 dark:border-white/5">
                <h4 className="text-zinc-900 dark:text-white text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Move size={14} className="text-gold-500" />
                  Instructions
                </h4>
                <ul className="text-zinc-500 dark:text-white/40 text-[11px] space-y-2 list-disc pl-4">
                  <li>Drag the jewellery to position it.</li>
                  <li>Use the zoom controls to adjust size.</li>
                  <li>Ensure good lighting for best results.</li>
                </ul>
              </div>

              <div className="p-4 bg-gold-500/5 rounded-2xl border border-gold-500/10">
                <p className="text-gold-500 text-xs font-medium italic">
                  "Our virtual try-on uses advanced overlay technology to help you visualize the piece."
                </p>
              </div>
            </div>

            <button 
              onClick={() => window.open(`https://wa.me/919935365783?text=I just tried the ${product.name} virtually and I love it! Can I get more details?`, '_blank')}
              className="w-full bg-gold-600 hover:bg-gold-500 text-black py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 mt-auto"
            >
              Enquire on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
