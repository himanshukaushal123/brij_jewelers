import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white pt-24 pb-12 px-6 md:px-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-serif tracking-widest text-gold-500 font-bold mb-6">BRIJ JEWELLERS</h3>
            <p className="text-zinc-500 dark:text-white/40 text-sm leading-relaxed mb-8">
              Crafting timeless elegance since 1985. We specialize in bespoke high-end jewellery that celebrates life's most precious moments.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/10 flex items-center justify-center hover:bg-gold-600 hover:text-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-zinc-900 dark:text-white font-bold uppercase tracking-widest text-xs mb-8">Quick Links</h4>
            <ul className="space-y-4 text-zinc-500 dark:text-white/40 text-sm">
              {[
                { name: 'Collection', href: '#collection' },
                { name: 'Virtual Try-On', href: '#virtual-try-on' },
                { name: 'About Us', href: '#about-us' },
                { name: 'Contact', href: '#contact' },
                { name: 'Care Guide', href: '#' }
              ].map(link => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-gold-500 transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-zinc-900 dark:text-white font-bold uppercase tracking-widest text-xs mb-8">Categories</h4>
            <ul className="space-y-4 text-zinc-500 dark:text-white/40 text-sm">
              {['Rings', 'Necklaces', 'Earrings', 'Bangles'].map(link => (
                <li key={link}>
                  <a href="#collection" className="hover:text-gold-500 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-zinc-900 dark:text-white font-bold uppercase tracking-widest text-xs mb-8">Contact Us</h4>
            <ul className="space-y-6 text-zinc-500 dark:text-white/40 text-sm">
              <li className="flex gap-4">
                <MapPin className="text-gold-500 shrink-0" size={20} />
                <a 
                  href="https://maps.app.goo.gl/q16CUewcudeHc1bG6" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-gold-500 transition-colors"
                >
                  Chauri bazar, Basti, <br />
                  Uttar Pradesh 272129, India
                </a>
              </li>
              <li className="flex gap-4">
                <Phone className="text-gold-500 shrink-0" size={20} />
                <span>+91 99353 65783</span>
              </li>
              <li className="flex gap-4">
                <Mail className="text-gold-500 shrink-0" size={20} />
                <span>info@brijjewellers.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-zinc-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-400 dark:text-white/20 text-[10px] uppercase tracking-[0.2em]">
          <p>© 2026 Brij Jewellers. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
