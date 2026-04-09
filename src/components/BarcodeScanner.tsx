import { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { motion } from 'motion/react';
import { X, QrCode, Search } from 'lucide-react';

interface BarcodeScannerProps {
  onScan: (decodedText: string) => void;
  onClose: () => void;
}

export default function BarcodeScanner({ onScan, onClose }: BarcodeScannerProps) {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      { fps: 10, qrbox: { width: 250, height: 250 } },
      /* verbose= */ false
    );

    scanner.render(
      (decodedText) => {
        onScan(decodedText);
        scanner.clear();
      },
      (err) => {
        // Silently handle scan errors (common during continuous scanning)
      }
    );

    return () => {
      scanner.clear().catch(error => console.error("Failed to clear scanner", error));
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] bg-black/80 dark:bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
    >
      <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 p-8 shadow-2xl transition-colors duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2 hover:bg-zinc-100 dark:hover:bg-white text-zinc-900 dark:text-white dark:hover:text-black rounded-full transition-all"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gold-500/10 dark:bg-gold-500/20 rounded-full flex items-center justify-center text-gold-500 mx-auto mb-4">
            <QrCode size={32} />
          </div>
          <h2 className="text-2xl font-serif text-zinc-900 dark:text-white mb-2">Scan Barcode</h2>
          <p className="text-zinc-500 dark:text-white/40 text-sm">Point your camera at a product barcode to view details.</p>
        </div>

        <div id="reader" className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-black" />

        <div className="mt-8 p-4 bg-zinc-50 dark:bg-white/5 rounded-xl text-center">
          <p className="text-zinc-400 dark:text-white/40 text-xs">
            Supported formats: QR Code, Barcode, Data Matrix
          </p>
        </div>
      </div>
    </motion.div>
  );
}
