import { useEffect, useState } from 'react';

const frameCount = 240;
const frameStep = 1;
const framePrefix = '/animation-frames/ezgif-frame-';

export default function HeroAnimation() {
  const [scrollY, setScrollY] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [hoverFrame, setHoverFrame] = useState(50);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const preloads = [];
    for (let i = 1; i <= 50; i += 1) {
      const index = i;
      const img = new Image();
      img.src = `${framePrefix}${String(index).padStart(3, '0')}.jpg`;
      preloads.push(img);
    }
    return () => {
      preloads.forEach((img) => {
        img.src = '';
      });
    };
  }, []);

  useEffect(() => {
    let interval;
    if (isHovering) {
      interval = setInterval(() => {
        setHoverFrame((prev) => (prev % frameCount) + 1);
      }, 20);
    }
    return () => clearInterval(interval);
  }, [isHovering]);

  const heroProgress = Math.min(1, scrollY / 600);
  const frameIndex = isHovering ? hoverFrame : 1 + Math.min(frameCount - 1, Math.floor(heroProgress * (frameCount - 1))) * frameStep;
  const frameSequenceSrc = `${framePrefix}${String(frameIndex).padStart(3, '0')}.jpg`;

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setHoverFrame(1);
  };

  return (
    <div className="hero-environment" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="hero-sequence">
        <img src={frameSequenceSrc} alt="SCAR 18 cinematic sequence" />
      </div>
    </div>
  );
}