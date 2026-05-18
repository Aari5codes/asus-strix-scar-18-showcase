import { ReactNode, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Layout({ children }: { children: ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMenuOpen]);

  return (
    <div className="relative min-h-screen bg-background text-gray-100 font-sans selection:bg-brand-red/30">
      <motion.header
        className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-8 py-4 md:py-5 border-b border-white/10 bg-background/70 backdrop-blur-xl transition-all"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="font-display font-bold uppercase tracking-widest text-xs md:text-sm">
          ROG Strix SCAR 18
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          {['Performance', 'Specs', 'Pricing'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative hover:text-white transition-colors group"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-brand-cyan/50 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a
            href="#pricing"
            className="hidden sm:inline-block px-5 md:px-6 py-2 md:py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all hover:shadow-[0_0_30px_rgba(255,0,60,0.2)] text-xs md:text-sm font-medium"
          >
            Experience SCAR 18
          </a>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-white/5 border border-white/10 text-white transition-colors"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[61px] bottom-0 z-40 md:hidden bg-background/95 backdrop-blur-2xl border-t border-white/10 flex flex-col justify-between p-8"
          >
            <div className="flex flex-col gap-6 mt-8">
              {['Performance', 'Specs', 'Pricing'].map((item, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold font-display text-gray-300 hover:text-white transition-colors py-2 border-b border-white/5 flex items-center justify-between"
                >
                  <span>{item}</span>
                  <span className="text-brand-red">→</span>
                </motion.a>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-4 mb-8"
            >
              <a
                href="#pricing"
                onClick={() => setIsMenuOpen(false)}
                className="w-full text-center py-4 rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan text-white font-bold text-sm shadow-[0_0_15px_rgba(0,229,255,0.3)]"
              >
                Experience SCAR 18
              </a>
              <div className="text-center text-[10px] text-gray-500 uppercase tracking-widest">
                ROG Strix SCAR 18 • 2025 Edition
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>{children}</main>
    </div>
  );
}
