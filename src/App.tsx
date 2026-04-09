import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ProductDetailModal from './components/ProductDetailModal';
import VirtualTryOn from './components/VirtualTryOn';
import BarcodeScanner from './components/BarcodeScanner';
import AddProductModal from './components/Admin/AddProductModal';
import Testimonials from './components/Testimonials';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Tooltip from './components/ui/Tooltip';
import { Product } from './types';
import { useProducts } from './hooks/useProducts';
import { MessageCircle, QrCode, Plus } from 'lucide-react';

export default function App() {
  const { products, addProduct, deleteProduct } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [tryOnProduct, setTryOnProduct] = useState<Product | null>(null);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate premium loading
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleScan = (barcode: string) => {
    const product = products.find(p => p.barcode === barcode || p.id === barcode);
    if (product) {
      setSelectedProduct(product);
      setIsScannerOpen(false);
    } else {
      alert("Product not found for this barcode.");
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-black flex flex-col items-center justify-center z-[200] transition-colors duration-300">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-32 h-32"
        >
          <div className="absolute inset-0 border-4 border-gold-500/20 rounded-full" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-4 border-t-gold-500 rounded-full"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-gold-500 font-serif text-2xl font-bold">B</span>
          </div>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-gold-500 uppercase tracking-[0.4em] text-[10px] font-bold"
        >
          Opening the Vault
        </motion.p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-black dark:text-white selection:bg-gold-500 selection:text-black transition-colors duration-300">
      <Navbar />
      
      <main>
        <Hero />
        
        <div id="virtual-try-on" /> {/* Anchor for navigation */}
        
        <ProductGrid 
          products={products}
          onView3D={setSelectedProduct} 
          onTryOn={setTryOnProduct} 
        />
        
        <Testimonials />
        <AboutUs />
        <Contact />
      </main>

      <Footer />

      {/* Floating Actions */}
      <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4 items-end">
        <Tooltip content="Add Product">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsAddModalOpen(true)}
            className="w-14 h-14 bg-gold-600 text-black rounded-full flex items-center justify-center shadow-2xl hover:bg-gold-500 transition-colors"
          >
            <Plus size={24} />
          </motion.button>
        </Tooltip>

        <Tooltip content="Scan Barcode">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsScannerOpen(true)}
            className="w-14 h-14 bg-zinc-100 dark:bg-white text-zinc-900 dark:text-black rounded-full flex items-center justify-center shadow-2xl hover:bg-gold-500 transition-colors border border-zinc-200 dark:border-transparent"
          >
            <QrCode size={24} />
          </motion.button>
        </Tooltip>

        <Tooltip content="WhatsApp Support">
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            href="https://wa.me/919935365783"
            target="_blank"
            rel="noreferrer"
            className="w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-green-500 transition-colors"
          >
            <MessageCircle size={24} />
          </motion.a>
        </Tooltip>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
        
        {tryOnProduct && (
          <VirtualTryOn 
            product={tryOnProduct} 
            onClose={() => setTryOnProduct(null)} 
          />
        )}

        {isScannerOpen && (
          <BarcodeScanner 
            onScan={handleScan} 
            onClose={() => setIsScannerOpen(false)} 
          />
        )}

        {isAddModalOpen && (
          <AddProductModal 
            onAdd={addProduct}
            onClose={() => setIsAddModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
