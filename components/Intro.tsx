
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroProps {
  onComplete: () => void;
}

const Intro: React.FC<IntroProps> = ({ onComplete }) => {
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFinished(true);
      setTimeout(onComplete, 600); // Wait for exit animation
    }, 1800); // 1.8 seconds total duration
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Initial drawing animation for the logo
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { 
        duration: 1.2, 
        ease: "easeInOut",
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Cinematic Aura */}
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.3, 0.1],
          scale: [1, 1.1, 1] 
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[600px] h-[600px] rounded-full blur-[150px] bg-primary-500/10 pointer-events-none"
      />

      <div className="relative flex flex-col items-center">
        {/* Neon Initials Drawing */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <motion.path
              d="M10 90V10L50 50L90 10V90"
              stroke="var(--primary-color)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={pathVariants}
              initial="hidden"
              animate="visible"
              style={{
                filter: 'drop-shadow(0 0 10px var(--primary-color))',
              }}
            />
          </svg>
        </motion.div>

        {/* Brand Reveal */}
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <h1 className="text-white font-heading text-xl font-black tracking-[1em] uppercase mb-4">
              MOEEZ
            </h1>
            <div className="h-[2px] w-12 bg-primary-500 shadow-neon animate-pulse" />
          </motion.div>
        </div>

        {/* Loading Progress Line */}
        <div className="absolute -bottom-24 w-40 h-[1px] bg-white/5 overflow-hidden">
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.8, ease: "linear" }}
            className="w-full h-full bg-primary-500 shadow-neon"
          />
        </div>
      </div>

      {/* Grid Overlay for depth */}
      <div className="absolute inset-0 bg-grid-power opacity-[0.03] pointer-events-none" />
    </motion.div>
  );
};

export default Intro;
