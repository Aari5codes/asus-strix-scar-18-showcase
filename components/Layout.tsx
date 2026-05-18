import { ReactNode, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

export default function Layout({ children }: { children: ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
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

  return (
    <div className="relative min-h-screen bg-background text-gray-100 font-sans selection:bg-brand-red/30">
      <motion.header
        className="relative z-50 flex items-center justify-between px-8 py-5 border-b border-white/10 bg-background/70 backdrop-blur-xl"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="font-display font-bold uppercase tracking-widest text-sm">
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
        <a
          href="#pricing"
          className="px-6 py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all hover:shadow-[0_0_30px_rgba(255,0,60,0.2)] text-sm font-medium"
        >
          Experience SCAR 18
        </a>
      </motion.header>
      <main>{children}</main>
    </div>
  );
}
