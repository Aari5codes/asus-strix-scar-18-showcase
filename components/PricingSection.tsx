import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';

const currencyRates: Record<string, number> = {
  USD: 1, INR: 83.5, EUR: 0.92, GBP: 0.79, AED: 3.67, 
  JPY: 155, AUD: 1.52, CAD: 1.35, SGD: 1.35, CNY: 7.23,
};

const currencySymbols: Record<string, string> = {
  USD: '$', INR: '₹', EUR: '€', GBP: '£', AED: 'د.إ',
  JPY: '¥', AUD: 'A$', CAD: 'C$', SGD: 'S$', CNY: '¥',
};

const usdBasePrice = 2699.99;

export default function PricingSection() {
  const [currency, setCurrency] = useState('USD');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const priceValue = useMemo(() => usdBasePrice * currencyRates[currency], [currency]);
  
  const formattedPrice = useMemo(() => {
    return priceValue.toLocaleString('en-US', {
      minimumFractionDigits: currency === 'JPY' ? 0 : 2,
      maximumFractionDigits: currency === 'JPY' ? 0 : 2,
    });
  }, [priceValue, currency]);

  return (
    <section id="pricing" className="relative min-h-screen bg-surface-light py-20 lg:py-32 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full">
        
        <div className="text-center mb-10 lg:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tighter mb-4 text-gradient"
          >
            Victory begins here.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-sm sm:text-lg max-w-lg mx-auto"
          >
            ROG Strix SCAR 18 (2025). Built for those who demand everything.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-24 items-center">
          
          {/* Dual Renders */}
          <div className="relative h-[280px] xs:h-[350px] sm:h-[450px] lg:h-[600px] flex items-center justify-center scale-95 sm:scale-100">
             <div className="absolute inset-0 bg-gradient-to-br from-brand-red/5 to-brand-cyan/5 rounded-3xl" />
             <motion.img 
               src="/laptop.png" 
               alt="Pristine SCAR 18"
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="absolute w-7/12 object-contain drop-shadow-2xl z-20 left-4 sm:left-8"
             />
             <motion.img 
               src="/exploded.png" 
               alt="Exploded SCAR 18"
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="absolute w-7/12 object-contain right-4 sm:right-8 mix-blend-screen opacity-85 z-10 scale-90"
             />
          </div>

          {/* Pricing Terminal */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-6 sm:p-8 md:p-12 w-full"
          >
            <div className="flex justify-between items-center mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-white/10">
               <div>
                 <div className="text-[10px] sm:text-xs text-brand-red tracking-widest uppercase mb-1 sm:mb-2">Base Model</div>
                 <div className="text-base sm:text-xl font-bold text-white leading-tight">RTX 4090 / 64GB DDR5 / 2TB NVMe</div>
               </div>
            </div>

            <div className="mb-8 sm:mb-10">
              <div className="text-xs sm:text-sm text-gray-400 mb-1.5 sm:mb-2">Live Price</div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <AnimatePresence mode="popLayout">
                  <motion.div 
                    key={currency}
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="text-3xl sm:text-5xl lg:text-7xl font-display font-bold text-white neon-text-glow flex items-start break-all"
                  >
                    <span className="text-xl sm:text-2xl lg:text-3xl mt-1 sm:mt-2 mr-1">{currencySymbols[currency]}</span>
                    {formattedPrice}
                  </motion.div>
                </AnimatePresence>

                {/* Currency Selector */}
                <div className="relative mb-1 sm:mb-2">
                  <button 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-xs sm:text-sm font-medium"
                  >
                    {currency} <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  
                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 10 }}
                        className="absolute bottom-full mb-2 right-0 w-28 sm:w-32 glass-panel rounded-xl py-1.5 sm:py-2 z-50 shadow-2xl max-h-48 overflow-y-auto"
                      >
                        {Object.keys(currencyRates).map(cur => (
                          <button
                            key={cur}
                            onClick={() => {
                              setCurrency(cur);
                              setIsDropdownOpen(false);
                            }}
                            className={`w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 hover:bg-white/10 transition-colors text-xs sm:text-sm ${currency === cur ? 'text-brand-cyan font-bold' : 'text-gray-300'}`}
                          >
                            {cur}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
               <button className="flex items-center justify-center gap-1.5 sm:gap-2 py-3.5 sm:py-4 rounded-xl bg-white text-black text-xs sm:text-sm font-bold hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                 ASUS Store <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
               </button>
               <button className="flex items-center justify-center gap-1.5 sm:gap-2 py-3.5 sm:py-4 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-bold transition-all hover:border-white/40">
                 Amazon
               </button>
            </div>

            {/* Contact / Notify */}
            <div className="pt-6 sm:pt-8 border-t border-white/10">
               <div className="text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4">Stay updated on availability</div>
               <div className="flex flex-col sm:flex-row gap-3">
                 <input 
                   type="email" 
                   placeholder="Enter your email" 
                   className="flex-1 bg-background/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan/50 transition-colors text-xs sm:text-sm text-white"
                 />
                 <button className="px-5 py-3 sm:py-0 rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan text-white font-bold text-xs sm:text-sm shadow-[0_0_15px_rgba(0,229,255,0.3)] hover:shadow-[0_0_25px_rgba(0,229,255,0.5)] transition-shadow">
                   Notify Me
                 </button>
               </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
