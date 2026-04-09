import { motion } from 'motion/react';
import { Award, ShieldCheck, Clock, Gem } from 'lucide-react';

export default function AboutUs() {
  const features = [
    {
      icon: <Gem className="text-gold-500" size={32} />,
      title: "Purest Quality",
      description: "Every piece is crafted with the finest metals and hand-selected gemstones, ensuring unparalleled brilliance."
    },
    {
      icon: <Award className="text-gold-500" size={32} />,
      title: "Certified Luxury",
      description: "All our jewellery comes with international certifications of authenticity and purity."
    },
    {
      icon: <ShieldCheck className="text-gold-500" size={32} />,
      title: "Trusted Legacy",
      description: "Serving generations with honesty and integrity, building a legacy of trust since our inception."
    },
    {
      icon: <Clock className="text-gold-500" size={32} />,
      title: "Timeless Design",
      description: "Our designs blend traditional craftsmanship with modern aesthetics to create pieces that never go out of style."
    }
  ];

  return (
    <section id="about-us" className="py-24 px-6 md:px-20 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
              Our Story
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-zinc-900 dark:text-white mb-8 leading-tight">
              A Legacy of <br />
              <span className="text-gold-500 italic">Excellence</span> & Trust
            </h2>
            <div className="space-y-6 text-zinc-600 dark:text-white/60 text-lg leading-relaxed">
              <p>
                Brij Jewellers has been a cornerstone of luxury and craftsmanship for decades. Our journey began with a simple vision: to create jewellery that doesn't just adorn, but tells a story of elegance and heritage.
              </p>
              <p>
                Every piece in our collection is a testament to the skill of our master artisans, who pour their heart and soul into every detail. From the initial sketch to the final polish, we maintain the highest standards of quality and precision.
              </p>
              <p>
                We believe that jewellery is more than just an accessory; it's an investment in memories and a celebration of life's most precious moments.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-3xl hover:border-gold-500/30 transition-colors group shadow-sm hover:shadow-md"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-serif text-zinc-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-zinc-500 dark:text-white/40 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
