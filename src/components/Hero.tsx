import { Canvas } from '@react-three/fiber';
import { motion } from 'motion/react';
import { PresentationControls, Stage, Environment } from '@react-three/drei';
import JewelleryModel from './3D/JewelleryModel';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full bg-white dark:bg-black overflow-hidden flex flex-col md:flex-row items-center justify-center px-6 md:px-20 pt-20 transition-colors duration-300">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-900/10 dark:bg-gold-900/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="flex-1 z-10 text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 text-gold-500 uppercase tracking-[0.3em] text-xs font-bold mb-4">
            <Sparkles size={14} />
            Exquisite Craftsmanship
          </span>
          <h1 className="text-5xl md:text-8xl font-serif text-zinc-900 dark:text-white leading-tight mb-6">
            Crafting <br />
            <span className="text-gold-500 italic">Timeless</span> <br />
            Elegance
          </h1>
          <p className="text-zinc-600 dark:text-white/60 text-lg max-w-md mb-10 leading-relaxed">
            Discover our curated collection of high-end jewellery, where tradition meets modern luxury.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a href="#collection" className="w-full sm:w-auto bg-gold-600 hover:bg-gold-500 text-black px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all duration-300 group">
              Explore Collection
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#virtual-try-on" className="w-full sm:w-auto border border-zinc-200 dark:border-white/20 hover:border-gold-500 hover:text-gold-500 text-zinc-900 dark:text-white px-8 py-4 rounded-full font-bold transition-all duration-300 backdrop-blur-sm text-center">
              Try Virtually
            </a>
          </div>
        </motion.div>
      </div>

      <div className="flex-1 h-[400px] md:h-full w-full relative">
        <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} shadow-mapSize={[512, 512]} castShadow />
          <PresentationControls
            global
            rotation={[0, 0.3, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
          >
            <Stage environment="city" intensity={0.6}>
              <JewelleryModel 
                category="Rings" 
                materialProps={{ 
                  color: "#FFD700", 
                  metalness: 1, 
                  roughness: 0.1, 
                  clearcoat: 1, 
                  envMapIntensity: 2.5,
                  reflectivity: 1,
                  ior: 1.5,
                  sheen: 0.5,
                  sheenRoughness: 0.2,
                  sheenColor: '#ffffff'
                }} 
              />
            </Stage>
          </PresentationControls>
          <Environment preset="city" />
        </Canvas>
      </div>
    </section>
  );
}
