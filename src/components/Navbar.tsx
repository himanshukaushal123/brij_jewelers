import { motion } from 'motion/react';
import { ShoppingBag, Search, Menu, X, Phone, TrendingUp, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { useGoldRates } from '../hooks/useGoldRates';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { rates, loading, isLive, error } = useGoldRates();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      {/* Top Bar - Live Rates */}
      <div className={cn(
        "relative h-10 flex items-center justify-center border-b transition-all duration-700 overflow-hidden",
        error 
          ? "bg-red-600 text-white border-red-400" 
          : "bg-gradient-to-r from-[#B8860B] via-[#FFD700] to-[#B8860B] text-black border-gold-400/50 shadow-[0_0_30px_rgba(212,175,55,0.4)]"
      )}>
        <div className="flex items-center w-full max-w-7xl px-4 h-full">
          {/* Status Badge */}
          <div className="flex items-center gap-2 px-4 h-full bg-black/10 backdrop-blur-sm border-r border-black/10 shrink-0 z-10">
            <div className={cn(
              "w-2 h-2 rounded-full animate-pulse",
              isLive ? "bg-green-600 shadow-[0_0_8px_rgba(22,163,74,0.8)]" : "bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.8)]"
            )} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">
              {error ? 'System Error' : (isLive ? 'Live Market' : 'Estimated')}
            </span>
          </div>

          {/* Ticker Container */}
          <div className="flex-1 overflow-hidden relative h-full flex items-center">
            <motion.div 
              animate={{ x: [0, -1000] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="flex items-center gap-16 whitespace-nowrap pl-8"
            >
              <div className="flex items-center gap-12">
                {error ? (
                  <span className="text-xs font-bold italic flex items-center gap-2">
                    <TrendingUp size={14} /> Connection Interrupted: {error}. Using secure fallback rates.
                  </span>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] opacity-60 font-bold">24K GOLD</span>
                      <span className="text-sm font-black tabular-nums">₹{rates.gold24k.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] opacity-60 font-bold">22K GOLD</span>
                      <span className="text-sm font-black tabular-nums">₹{rates.gold22k.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] opacity-60 font-bold">18K GOLD</span>
                      <span className="text-sm font-black tabular-nums">₹{rates.gold18k.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] opacity-60 font-bold">SILVER</span>
                      <span className="text-sm font-black tabular-nums">₹78,450</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-black/5 rounded-full">
                      <span className="text-[9px] font-bold opacity-40">UPDATED</span>
                      <span className="text-[10px] font-black">{new Date(rates.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </>
                )}
              </div>
              
              {/* Duplicate for seamless loop */}
              <div className="flex items-center gap-12">
                {error ? (
                  <span className="text-xs font-bold italic flex items-center gap-2">
                    <TrendingUp size={14} /> Connection Interrupted: {error}. Using secure fallback rates.
                  </span>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] opacity-60 font-bold">24K GOLD</span>
                      <span className="text-sm font-black tabular-nums">₹{rates.gold24k.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] opacity-60 font-bold">22K GOLD</span>
                      <span className="text-sm font-black tabular-nums">₹{rates.gold22k.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] opacity-60 font-bold">18K GOLD</span>
                      <span className="text-sm font-black tabular-nums">₹{rates.gold18k.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] opacity-60 font-bold">SILVER</span>
                      <span className="text-sm font-black tabular-nums">₹78,450</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-black/5 rounded-full">
                      <span className="text-[9px] font-bold opacity-40">UPDATED</span>
                      <span className="text-[10px] font-black">{new Date(rates.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className={cn(
        "px-6 py-4 flex items-center justify-between backdrop-blur-md border-b transition-colors duration-300",
        "bg-white/80 dark:bg-black/20 border-zinc-200 dark:border-white/10"
      )}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-serif tracking-widest text-gold-500 font-bold"
        >
          BRIJ JEWELLERS
        </motion.div>

        <div className={cn(
          "hidden md:flex items-center space-gap-8 text-sm uppercase tracking-widest transition-colors duration-300",
          "text-zinc-600 dark:text-white/80"
        )}>
          {['Collection', 'Virtual Try-On', 'About Us', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/ /g, '-')}`}
              className="hover:text-gold-400 transition-colors duration-300 mx-4"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors text-zinc-600 dark:text-white/80"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="text-zinc-600 dark:text-white/80 hover:text-gold-400 transition-colors">
            <Search size={20} />
          </button>
          <button className="text-zinc-600 dark:text-white/80 hover:text-gold-400 transition-colors md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <a 
            href="https://wa.me/919935365783" 
            target="_blank" 
            rel="noreferrer"
            className="hidden md:flex items-center gap-2 bg-gold-600 hover:bg-gold-500 text-black px-4 py-2 rounded-full font-medium transition-all duration-300"
          >
            <Phone size={16} />
            <span>Enquire</span>
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "absolute top-full left-0 w-full backdrop-blur-xl p-8 flex flex-col gap-6 text-center md:hidden border-b transition-colors duration-300",
            "bg-white/95 dark:bg-black/95 border-zinc-200 dark:border-white/10"
          )}
        >
          {['Collection', 'Virtual Try-On', 'About Us', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/ /g, '-')}`}
              className="text-lg uppercase tracking-widest text-zinc-600 dark:text-white/80 hover:text-gold-400"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
