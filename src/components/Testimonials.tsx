import { motion } from 'motion/react';
import { REVIEWS } from '../constants';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-24 px-6 md:px-20 bg-white dark:bg-zinc-950 relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif text-zinc-900 dark:text-white mb-4">Client Stories</h2>
          <p className="text-zinc-500 dark:text-white/40 max-w-md mx-auto">
            Hear from our patrons who have experienced the magic of Brij Jewellers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-8 rounded-[2rem] relative group shadow-sm"
            >
              <Quote className="absolute top-8 right-8 text-gold-500/10 dark:text-gold-500/20 group-hover:text-gold-500/40 transition-colors" size={60} />
              
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={review.image} 
                  alt={review.user} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-gold-500/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-zinc-900 dark:text-white font-bold">{review.user}</h4>
                  <div className="flex gap-1 text-gold-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-zinc-600 dark:text-white/60 italic leading-relaxed relative z-10">
                "{review.comment}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
