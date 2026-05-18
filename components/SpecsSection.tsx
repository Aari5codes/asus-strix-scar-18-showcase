import { useRef } from 'react';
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
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rotateY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const yParallax = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section ref={containerRef} id="specs" className="relative min-h-screen bg-[#0A0A0C] py-32 overflow-hidden flex items-center">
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
      
      <div className="max-w-7xl mx-auto px-8 w-full relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Hardware Visualization Area */}
        <div className="relative h-[600px] flex items-center justify-center perspective-[1200px]">
          <motion.div
            style={{ rotateY, y: yParallax }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* Centerpiece CPU/GPU representation */}
            <motion.div 
              animate={{ rotateZ: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="absolute w-64 h-64 rounded-full border border-brand-cyan/30 border-dashed"
            />
            <motion.div 
              animate={{ rotateZ: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute w-48 h-48 rounded-full border border-brand-red/30"
            />
            
            <div className="relative w-32 h-32 bg-surface backdrop-blur-xl border border-white/20 rounded-2xl shadow-[0_0_50px_rgba(0,229,255,0.2)] flex items-center justify-center z-10">
               <div className="w-16 h-16 bg-gradient-to-br from-brand-red to-brand-cyan rounded-lg blur-[2px]" />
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
                className="absolute glass-panel px-5 py-3 rounded-xl whitespace-nowrap cursor-pointer group"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate(calc(-50% + ${card.x}), calc(-50% + ${card.y}))`,
                }}
              >
                 <div className="absolute inset-0 rounded-xl bg-brand-cyan/0 group-hover:bg-brand-cyan/10 transition-colors duration-300" />
                 <div className="text-[10px] text-brand-cyan tracking-widest uppercase mb-1">{card.label}</div>
                 <div className="text-sm font-bold text-white shadow-brand-cyan">{card.value}</div>
                 
                 {/* Connection Line (visual only) */}
                 <svg className="absolute w-full h-full pointer-events-none -z-10 overflow-visible opacity-30" style={{ left: 0, top: 0 }}>
                    <line x1="50%" y1="50%" x2="0" y2="0" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-brand-cyan" />
                 </svg>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Copy Area */}
        <div className="relative">
          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-gradient">
              Built from the inside out.
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed">
              Navigate the SCAR 18’s internal architecture through a premium visual interface: processor power, vapor chamber cooling, DDR5 memory, per-key RGB keyboard structure, and full-width thermal design.
            </p>
            
            <ul className="space-y-4">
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
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="flex items-center gap-3 text-gray-300"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-red shadow-[0_0_10px_rgba(255,0,60,0.8)]" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
