import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

const statCards = [
  { label: 'GPU Power', value: '175W' },
  { label: 'Refresh Rate', value: '240Hz' },
  { label: 'Brightness', value: '1200 Nits' },
  { label: 'Memory Speed', value: '5600MHz' },
  { label: 'Cooling', value: 'Tri-Fan' },
  { label: 'Connectivity', value: 'Wi-Fi 7' },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const interactRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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
    offset: ['start start', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
  
  // 3D Mouse Tracking
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  
  // Snappy springs for "without time delay" feel
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [15, -15]), { damping: 40, stiffness: 400 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-15, 15]), { damping: 40, stiffness: 400 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (hasMounted && isDesktop && interactRef.current) {
      const rect = interactRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  const handlePlay = () => {
    if (videoRef.current && !isPlaying) {
      setIsPlaying(true);
      setHasPlayed(true);
      
      // Force the animation to take exactly 4 seconds
      const duration = videoRef.current.duration;
      if (duration && !isNaN(duration)) {
        videoRef.current.playbackRate = duration / 4.0;
      }
      
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
  };

  return (
    <section ref={containerRef} id="performance" className="relative h-auto lg:h-[200vh] bg-background">
      <div className="relative lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden flex flex-col items-center justify-center w-full min-h-screen py-16 lg:py-0 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Ambient Lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,60,0.08),transparent_50%)] pointer-events-none" />
        
        {/* Interactive 3D Animation Sequence Area */}
        <motion.div 
          ref={interactRef}
          className="relative w-full max-w-[500px] lg:max-w-[900px] aspect-video z-10 flex items-center justify-center perspective-[1200px] cursor-pointer group rounded-3xl overflow-hidden border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.8)] bg-black/40 backdrop-blur-sm order-2 lg:order-none my-8 lg:my-0 scale-95 sm:scale-100"
          style={{ 
            scale: hasMounted && isDesktop ? scale : 1, 
            rotateX: hasMounted && isDesktop ? rotateX : 0, 
            rotateY: hasMounted && isDesktop ? rotateY : 0 
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handlePlay}
        >
          {/* Actual Explosion Animation embedded as a 3D object */}
          <video 
            ref={videoRef}
            src="/explosion-animation.mp4" 
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 z-20 mix-blend-screen"
            muted 
            playsInline
            onEnded={handleVideoEnd}
            style={{ opacity: hasPlayed ? 1 : 0 }}
          />

          {/* Base Laptop Poster (Shows before playing) */}
          <motion.img 
            src="/laptop.png" 
            alt="ROG Strix SCAR 18" 
            className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10 p-4"
            animate={{ opacity: hasPlayed ? 0 : 1 }}
            transition={{ duration: 0.5 }}
          />
          
          {/* Play Button Overlay */}
          {!isPlaying && !hasPlayed && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-all duration-300 z-40 pointer-events-none">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(255,0,60,0.3)] transition-transform duration-300 group-hover:scale-110">
                <div className="w-0 h-0 border-t-[8px] sm:border-t-[10px] border-t-transparent border-l-[12px] sm:border-l-[16px] border-l-white border-b-[8px] sm:border-b-[10px] border-b-transparent ml-1" />
              </div>
            </div>
          )}
        </motion.div>

        {/* Cinematic Copy */}
        <motion.div 
          className="relative lg:absolute lg:bottom-20 lg:left-10 md:left-20 z-20 max-w-2xl order-1 lg:order-none w-full text-center lg:text-left px-4 lg:px-0"
          style={{ 
            opacity: hasMounted && isDesktop ? opacity : 1, 
            y: hasMounted && isDesktop ? yText : 0 
          }}
        >
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-brand-red font-display tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-3 sm:mb-4"
          >
            ROG Strix SCAR 18
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tighter leading-tight lg:leading-none mb-4 lg:mb-6 text-gradient"
          >
            Engineered beyond limits.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-sm sm:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0"
          >
            Desktop-class performance reimagined for the next generation of gaming. Powered by Intel Core Ultra architecture and next-generation RTX graphics.
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <div className="relative lg:absolute lg:right-10 md:right-20 lg:top-1/2 lg:-translate-y-1/2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3 sm:gap-4 z-20 order-3 lg:order-none mt-8 lg:mt-0 w-full lg:w-auto justify-items-center px-4 lg:px-0">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 * i }}
              whileHover={{ scale: 1.05, y: -3 }}
              className="glass-card p-4 sm:p-5 w-full max-w-[170px] sm:max-w-none lg:w-40 flex flex-col justify-center relative overflow-hidden group"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <span className="text-2xl sm:text-3xl font-display font-bold text-white relative z-10 neon-text-glow">
                {stat.value}
              </span>
              <span className="text-[10px] sm:text-xs text-gray-400 tracking-wider uppercase mt-1.5 sm:mt-2 relative z-10">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
