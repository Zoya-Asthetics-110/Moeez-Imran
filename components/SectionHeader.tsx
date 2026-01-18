
import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  align?: 'left' | 'center';
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, align = 'left' }) => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className={`mb-16 ${align === 'center' ? 'text-center' : ''}`}
    >
      <motion.span 
        variants={fadeUp}
        className="text-primary-500 font-black tracking-[0.4em] uppercase text-xs mb-4 block"
      >
        {subtitle}
      </motion.span>
      <motion.h2 
        variants={fadeUp}
        className="text-4xl md:text-6xl font-black font-heading leading-tight"
      >
        {title}
      </motion.h2>
    </motion.div>
  );
};

export default SectionHeader;
