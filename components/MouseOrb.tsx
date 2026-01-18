
import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const MouseOrb: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring for the outer trailing glow ring
  const auraSpringConfig = { damping: 30, stiffness: 150, mass: 0.6 };
  const smoothX = useSpring(mouseX, auraSpringConfig);
  const smoothY = useSpring(mouseY, auraSpringConfig);

  // Precise spring for the neon core dot
  const dotSpringConfig = { damping: 25, stiffness: 800, mass: 0.1 };
  const dotX = useSpring(mouseX, dotSpringConfig);
  const dotY = useSpring(mouseY, dotSpringConfig);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleInteraction = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.glass') ||
        target.closest('.group') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    if (window.innerWidth >= 1024) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseover', handleInteraction);
    }

    return () => {
      window.removeEventListener('resize', checkDesktop);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleInteraction);
    };
  }, []);

  if (!isDesktop) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[10000]">
      {/* 1. Trailing Neon Ring (Cyan + Purple Blend) */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          left: 0,
          top: 0,
          translateX: '-50%',
          translateY: '-50%',
          background: "radial-gradient(circle, rgba(0, 224, 255, 0.15) 0%, rgba(162, 89, 255, 0.05) 50%, transparent 100%)",
        }}
        className="absolute w-12 h-12 rounded-full blur-[2px] border border-white/10"
        animate={{
          scale: isHovering ? 2.2 : 1,
          opacity: isHovering ? 1 : 0.6,
          borderColor: isHovering ? 'rgba(0, 224, 255, 0.4)' : 'rgba(255, 255, 255, 0.1)'
        }}
      />

      {/* 2. Soft Outer Glow (Cyan-Purple Aura) */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          left: 0,
          top: 0,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="absolute w-[120px] h-[120px] rounded-full blur-[40px] pointer-events-none opacity-20"
        animate={{
          scale: isHovering ? 1.5 : 1,
          background: isHovering 
            ? "radial-gradient(circle, rgba(0, 224, 255, 0.4) 0%, rgba(162, 89, 255, 0.2) 60%, transparent 100%)"
            : "radial-gradient(circle, rgba(0, 224, 255, 0.2) 0%, rgba(162, 89, 255, 0.1) 60%, transparent 100%)",
        }}
      />

      {/* 3. Neon Core Dot (Solid Precision Point) */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          left: 0,
          top: 0,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="absolute w-2.5 h-2.5 bg-white rounded-full z-[10001] shadow-[0_0_15px_rgba(0,224,255,1),0_0_30px_rgba(162,89,255,0.8)]"
        animate={{
          scale: isHovering ? 0.6 : 1,
          backgroundColor: isHovering ? '#00e0ff' : '#ffffff'
        }}
      />
    </div>
  );
};

export default MouseOrb;
