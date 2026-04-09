import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-20 bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold-500 uppercase tracking-[0.3em] text-xs font-bold mb-4 block"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif text-zinc-900 dark:text-white"
          >
            Connect With <span className="text-gold-500 italic">Us</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="p-8 bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-3xl shadow-sm">
              <h3 className="text-2xl font-serif text-zinc-900 dark:text-white mb-8">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0">
                    <Phone className="text-gold-500" size={18} />
                  </div>
                  <div>
                    <p className="text-zinc-500 dark:text-white/40 text-xs uppercase tracking-widest mb-1">Phone</p>
                    <p className="text-zinc-900 dark:text-white font-medium">+91 99353 65783</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0">
                    <Mail className="text-gold-500" size={18} />
                  </div>
                  <div>
                    <p className="text-zinc-500 dark:text-white/40 text-xs uppercase tracking-widest mb-1">Email</p>
                    <p className="text-zinc-900 dark:text-white font-medium">info@brijjewellers.com</p>
                  </div>
                </div>

                <a 
                  href="https://maps.app.goo.gl/q16CUewcudeHc1bG6" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-start gap-4 group/item"
                >
                  <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0 group-hover/item:bg-gold-500/20 transition-colors">
                    <MapPin className="text-gold-500" size={18} />
                  </div>
                  <div>
                    <p className="text-zinc-500 dark:text-white/40 text-xs uppercase tracking-widest mb-1">Location</p>
                    <p className="text-zinc-900 dark:text-white font-medium group-hover/item:text-gold-500 transition-colors">
                      Chauri bazar, Basti, <br />
                      Uttar Pradesh 272129, India
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-12 pt-12 border-t border-zinc-200 dark:border-white/10">
                <p className="text-zinc-500 dark:text-white/40 text-xs uppercase tracking-widest mb-6">Follow Us</p>
                <div className="flex gap-4">
                  {[Instagram, Facebook, Twitter].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-400 dark:text-white/60 hover:text-gold-500 hover:border-gold-500 transition-all">
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="p-8 md:p-12 bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-[2rem] space-y-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-zinc-500 dark:text-white/40 ml-4">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white focus:border-gold-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-zinc-500 dark:text-white/40 ml-4">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    placeholder="john@example.com"
                    className="w-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white focus:border-gold-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-zinc-500 dark:text-white/40 ml-4">Subject</label>
                <input 
                  required
                  type="text" 
                  value={formState.subject}
                  onChange={(e) => setFormState({...formState, subject: e.target.value})}
                  placeholder="Enquiry about..."
                  className="w-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white focus:border-gold-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-zinc-500 dark:text-white/40 ml-4">Message</label>
                <textarea 
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  placeholder="How can we help you?"
                  className="w-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-6 text-zinc-900 dark:text-white focus:border-gold-500 outline-none transition-all resize-none"
                />
              </div>

              <button 
                disabled={isSubmitting}
                className="w-full bg-gold-600 hover:bg-gold-500 disabled:bg-gold-800 text-black py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                ) : isSuccess ? (
                  "Message Sent Successfully!"
                ) : (
                  <>
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
