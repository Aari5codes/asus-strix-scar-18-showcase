import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const specCards = [
  { label: 'VRAM', value: '24GB GDDR7', x: '-40%', y: '-30%', delay: 0 },
  { label: 'Panel Type', value: 'Nebula HDR Mini LED', x: '40%', y: '-40%', delay: 0.1 },
  { label: 'Battery', value: '90Wh Fast Charging', x: '-50%', y: '10%', delay: 0.2 },
  { label: 'Keyboard', value: 'Per-Key RGB', x: '50%', y: '0%', delay: 0.3 },
  { label: 'Cooling', value: 'Tri-Fan Vapor Chamber', x: '-30%', y: '40%', delay: 0.4 },
  { label: 'Connectivity', value: 'Thunderbolt 5 • Wi-Fi 7', x: '30%', y: '50%', delay: 0.5 },
];

export default function SpecsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    setIsDesktop(window.innerWidth >= 1024);
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rotateY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const yParallax = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section ref={containerRef} id="specs" className="relative min-h-screen bg-[#0A0A0C] py-20 lg:py-32 overflow-hidden flex items-center">
      {/* Holographic Grid Background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 229, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          transform: 'perspective(500px) rotateX(60deg) scale(2)',
          transformOrigin: 'center top'
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        
        {/* Hardware Visualization Area */}
        <div className="relative h-[380px] sm:h-[480px] lg:h-[600px] flex items-center justify-center perspective-[1200px] w-full overflow-hidden lg:overflow-visible order-2 lg:order-none">
          <motion.div
            style={{ 
              rotateY: hasMounted && isDesktop ? rotateY : 0, 
              y: hasMounted && isDesktop ? yParallax : 0 
            }}
            className="relative w-full h-full flex items-center justify-center scale-[0.62] xs:scale-[0.75] sm:scale-[0.85] lg:scale-100 transition-transform duration-300"
          >
            {/* Centerpiece CPU/GPU representation */}
            <motion.div 
              animate={{ rotateZ: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-brand-cyan/30 border-dashed"
            />
            <motion.div 
              animate={{ rotateZ: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-brand-red/30"
            />
            
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 bg-surface backdrop-blur-xl border border-white/20 rounded-2xl shadow-[0_0_50px_rgba(0,229,255,0.2)] flex items-center justify-center z-10">
               <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-brand-red to-brand-cyan rounded-lg blur-[2px]" />
               <div className="absolute inset-2 border border-white/10 rounded-lg" />
            </div>

            {/* Floating Spec Cards */}
            {specCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: card.delay, type: 'spring' }}
                whileHover={{ scale: 1.05, zIndex: 20 }}
                className="absolute glass-panel px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl whitespace-nowrap cursor-pointer group"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate(calc(-50% + ${card.x}), calc(-50% + ${card.y}))`,
                }}
              >
                 <div className="absolute inset-0 rounded-xl bg-brand-cyan/0 group-hover:bg-brand-cyan/10 transition-colors duration-300" />
                 <div className="text-[9px] sm:text-[10px] text-brand-cyan tracking-widest uppercase mb-0.5 sm:mb-1">{card.label}</div>
                 <div className="text-xs sm:text-sm font-bold text-white shadow-brand-cyan">{card.value}</div>
                 
                 {/* Connection Line (visual only) */}
                 <svg className="absolute w-full h-full pointer-events-none -z-10 overflow-visible opacity-30" style={{ left: 0, top: 0 }}>
                    <line x1="50%" y1="50%" x2="0" y2="0" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-brand-cyan" />
                 </svg>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Copy Area */}
        <div className="relative order-1 lg:order-none px-4 sm:px-0">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tighter mb-4 sm:mb-6 text-gradient text-center lg:text-left">
              Built from the inside out.
            </h2>
            <p className="text-gray-400 text-sm sm:text-lg mb-6 sm:mb-8 max-w-lg leading-relaxed text-center lg:text-left mx-auto lg:mx-0">
              Navigate the SCAR 18’s internal architecture through a premium visual interface: processor power, vapor chamber cooling, DDR5 memory, per-key RGB keyboard structure, and full-width thermal design.
            </p>
            
            <ul className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 justify-items-center lg:justify-items-start max-w-lg mx-auto lg:mx-0">
              {[
                'Tri-Fan Vapor Chamber Technology',
                'Conductonaut Extreme Liquid Metal',
                'Full-width Heatsink Architecture'
              ].map((item, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="flex items-center gap-3 text-gray-300 text-xs sm:text-sm font-medium"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-red shadow-[0_0_10px_rgba(255,0,60,0.8)] flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
