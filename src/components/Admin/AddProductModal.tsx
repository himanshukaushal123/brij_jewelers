import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Plus, Image as ImageIcon, Tag, IndianRupee, Type, Briefcase, Sparkles, Scale, Loader2, Wand2 } from 'lucide-react';
import { Category, MetalType, Occasion, Product } from '../../types';
import { cn } from '../../lib/utils';
import { generateProductDescription } from '../../services/geminiService';

interface AddProductModalProps {
  onAdd: (product: Product) => void;
  onClose: () => void;
}

export default function AddProductModal({ onAdd, onClose }: AddProductModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Rings' as Category,
    metal: 'Gold' as MetalType,
    occasion: 'Wedding' as Occasion,
    makingCharges: '',
    diamondAmount: '',
    weight: '',
    purity: '22K' as '24K' | '22K' | '18K',
    description: '',
    image: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateDescription = async () => {
    if (!formData.name) {
      alert("Please enter a product name first to generate a description.");
      return;
    }

    setIsGenerating(true);
    try {
      const aiDescription = await generateProductDescription(formData.name, formData.category, formData.metal);
      setFormData(prev => ({ ...prev, description: aiDescription }));
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to generate description");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newProduct: Product = {
      id: `BJ-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      name: formData.name,
      category: formData.category,
      metal: formData.metal,
      occasion: formData.occasion,
      makingCharges: Number(formData.makingCharges) || 0,
      diamondAmount: Number(formData.diamondAmount) || 0,
      weight: formData.metal === 'Gold' ? Number(formData.weight) : undefined,
      purity: formData.metal === 'Gold' ? formData.purity : undefined,
      description: formData.description,
      image: formData.image || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
      barcode: `BJ-${Date.now()}`,
    };

    onAdd(newProduct);
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] bg-black/80 dark:bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-zinc-200 dark:border-white/10 shadow-2xl flex flex-col max-h-[90vh] transition-colors duration-300"
      >
        <div className="p-6 md:p-12 overflow-y-auto custom-scrollbar">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-zinc-900 dark:text-white mb-2">Add New Masterpiece</h2>
              <p className="text-zinc-500 dark:text-white/40 text-xs md:text-sm">Expand the Brij Jewellers collection with a new exquisite piece.</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-zinc-100 dark:hover:bg-white text-zinc-900 dark:text-white dark:hover:text-black rounded-full transition-all"
            >
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                  <Type size={14} /> Product Name
                </label>
                <input 
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Royal Emerald Band"
                  className="w-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white outline-none focus:border-gold-500 transition-all placeholder:text-zinc-400 dark:placeholder:text-white/20"
                />
              </div>

              {/* Making Charges */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                  <IndianRupee size={14} /> Making Charges
                </label>
                <input 
                  required
                  type="number"
                  value={formData.makingCharges}
                  onChange={e => setFormData({ ...formData, makingCharges: e.target.value })}
                  placeholder="e.g. 15000"
                  className="w-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white outline-none focus:border-gold-500 transition-all placeholder:text-zinc-400 dark:placeholder:text-white/20"
                />
              </div>

              {/* Diamond Amount */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                  <Sparkles size={14} /> Diamond/Stone Amount
                </label>
                <input 
                  type="number"
                  value={formData.diamondAmount}
                  onChange={e => setFormData({ ...formData, diamondAmount: e.target.value })}
                  placeholder="e.g. 105000"
                  className="w-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white outline-none focus:border-gold-500 transition-all placeholder:text-zinc-400 dark:placeholder:text-white/20"
                />
              </div>

              {/* Weight */}
              {formData.metal === 'Gold' && (
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                    <Scale size={14} /> Weight (Grams)
                  </label>
                  <input 
                    required
                    type="number"
                    step="0.01"
                    value={formData.weight}
                    onChange={e => setFormData({ ...formData, weight: e.target.value })}
                    placeholder="e.g. 12.5"
                    className="w-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white outline-none focus:border-gold-500 transition-all placeholder:text-zinc-400 dark:placeholder:text-white/20"
                  />
                </div>
              )}

              {/* Purity */}
              {formData.metal === 'Gold' && (
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                    <Sparkles size={14} /> Gold Purity
                  </label>
                  <select 
                    value={formData.purity}
                    onChange={e => setFormData({ ...formData, purity: e.target.value as any })}
                    className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white outline-none focus:border-gold-500 transition-all appearance-none"
                  >
                    <option value="24K">24K (99.9%)</option>
                    <option value="22K">22K (91.6%)</option>
                    <option value="18K">18K (75.0%)</option>
                  </select>
                </div>
              )}

              {/* Category */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                  <Tag size={14} /> Category
                </label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value as Category })}
                  className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white outline-none focus:border-gold-500 transition-all appearance-none"
                >
                  {['Rings', 'Necklaces', 'Earrings', 'Bangles'].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Metal */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                  <Sparkles size={14} /> Metal Type
                </label>
                <select 
                  value={formData.metal}
                  onChange={e => setFormData({ ...formData, metal: e.target.value as MetalType })}
                  className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white outline-none focus:border-gold-500 transition-all appearance-none"
                >
                  {['Gold', 'Silver', 'Platinum'].map(metal => (
                    <option key={metal} value={metal}>{metal}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Image URL */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                <ImageIcon size={14} /> Image URL
              </label>
              <input 
                type="url"
                value={formData.image}
                onChange={e => setFormData({ ...formData, image: e.target.value })}
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white outline-none focus:border-gold-500 transition-all placeholder:text-zinc-400 dark:placeholder:text-white/20"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                  <Briefcase size={14} /> Description
                </label>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleGenerateDescription();
                  }}
                  disabled={isGenerating}
                  className="relative z-30 flex items-center gap-2 text-[10px] uppercase tracking-wider text-gold-600 dark:text-gold-400 hover:text-gold-500 dark:hover:text-gold-300 transition-colors disabled:opacity-50 cursor-pointer p-1"
                >
                  {isGenerating ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : (
                    <Wand2 size={12} />
                  )}
                  {isGenerating ? 'Generating...' : 'Generate with AI'}
                </button>
              </div>
              <textarea 
                required
                rows={3}
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the craftsmanship and details..."
                className="w-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white outline-none focus:border-gold-500 transition-all resize-none text-sm placeholder:text-zinc-400 dark:placeholder:text-white/20"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-gold-600 hover:bg-gold-500 text-black py-5 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 text-lg shadow-xl shadow-gold-600/10"
            >
              <Plus size={20} />
              Add to Collection
            </button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}
