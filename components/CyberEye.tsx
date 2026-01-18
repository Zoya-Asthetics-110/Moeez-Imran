
import React from 'react';
import { motion, useSpring, useTransform, MotionValue } from 'framer-motion';

interface CyberEyeProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

const CyberEye: React.FC<CyberEyeProps> = ({ mouseX, mouseY }) => {
  const springConfig = { damping: 50, stiffness: 80, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Reduced ranges for smoother perception
  const pupilX = useTransform(smoothX, [-800, 800], [-30, 30]);
  const pupilY = useTransform(smoothY, [-800, 800], [-30, 30]);
  
  const hudX = useTransform(smoothX, [-800, 800], [-10, 10]);
  const hudY = useTransform(smoothY, [-800, 800], [-10, 10]);

  const rotateX = useTransform(smoothY, [-800, 800], [15, -15]);
  const rotateY = useTransform(smoothX, [-800, 800], [-15, 15]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
      <motion.div 
        style={{ rotateX, rotateY, perspective: 1000, willChange: 'transform' }}
        className="relative w-[300px] h-[300px] flex items-center justify-center"
      >
        {/* Orbital Ring */}
        <div className="absolute inset-0 border border-cyan-500/10 rounded-full border-dashed animate-[spin_20s_linear_infinite]" />

        {/* Dynamic Light Aura */}
        <div className="absolute w-48 h-48 rounded-full bg-cyan-500/5 blur-[50px]" />

        {/* The Core Eye Housing */}
        <motion.div 
          style={{ x: hudX, y: hudY }}
          className="relative w-40 h-40 rounded-full flex items-center justify-center glass border border-white/5 overflow-hidden shadow-[inset_0_0_30px_rgba(49,168,255,0.05)]"
        >
          {/* Inner Iris HUD */}
          <div className="absolute inset-0 opacity-10 animate-[spin_30s_linear_infinite]"
               style={{
                 background: 'conic-gradient(from 0deg, transparent, #31a8ff, transparent, #a259ff, transparent)',
                 maskImage: 'radial-gradient(circle, transparent 40%, black 100%)',
                 WebkitMaskImage: 'radial-gradient(circle, transparent 40%, black 100%)'
               }}
          />

          {/* Central Pupil */}
          <motion.div
            style={{ x: pupilX, y: pupilY }}
            className="relative w-12 h-12 flex items-center justify-center"
          >
            <div className="w-full h-full bg-white rounded-full shadow-[0_0_20px_#fff,0_0_40px_#31a8ff] z-10" />
            <motion.div 
              animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.1, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-[-10px] bg-cyan-400 rounded-full blur-[20px]"
            />
          </motion.div>
        </motion.div>

        {/* Brackets */}
        <motion.div style={{ x: hudX, y: hudY }} className="absolute inset-[-30px]">
           <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-500/30 rounded-tl-lg" />
           <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-purple-500/30 rounded-br-lg" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CyberEye;
