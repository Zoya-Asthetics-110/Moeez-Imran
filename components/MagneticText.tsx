
import React, { useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface MagneticTextProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  radius?: number;
}

const MagneticText: React.FC<MagneticTextProps> = ({ 
  children, 
  className = "", 
  strength = 15, 
  radius = 120 
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  
  const springConfig = { stiffness: 180, damping: 18, mass: 0.1 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);
  const glow = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    if (distance < radius) {
      const power = 1 - (distance / radius);
      x.set(distanceX * power * (strength / 100));
      y.set(distanceY * power * (strength / 100));
      glow.set(power);
    } else {
      reset();
    }
  };

  const reset = () => {
    x.set(0);
    y.set(0);
    glow.set(0);
  };

  const shadowValue = useTransform(glow, [0, 1], [
    "0px 0px 0px rgba(16, 185, 129, 0)", 
    "0px 0px 20px rgba(16, 185, 129, 0.6)"
  ]);

  return (
    <motion.span
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ 
        x, 
        y, 
        textShadow: shadowValue,
        willChange: 'transform'
      }}
      className={`inline-block transition-colors duration-300 ${className} select-none`}
    >
      {children}
    </motion.span>
  );
};

export default MagneticText;
