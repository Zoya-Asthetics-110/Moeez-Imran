
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const CTA: React.FC = () => {
  const marqueeVariants = {
    animate: {
      x: [0, -1035],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          ease: "linear",
        },
      },
    },
  };

  const words = ["LET'S WORK TOGETHER", "ESTABLISH CONNECTION", "DESIGN THE FUTURE", "LET'S WORK TOGETHER"];

  return (
    <section className="py-20 bg-black overflow-hidden border-t border-white/5">
      <div className="relative flex flex-col items-center">
        {/* Infinite Scrolling Marquee */}
        <div className="flex whitespace-nowrap mb-20 opacity-10 select-none pointer-events-none">
          <motion.div 
            className="flex space-x-20 text-[10rem] md:text-[15rem] font-black font-heading tracking-tighter text-white"
            variants={marqueeVariants}
            animate="animate"
          >
            {words.map((word, i) => (
              <span key={i} className={i % 2 !== 0 ? 'text-transparent stroke-text' : ''}>{word}</span>
            ))}
          </motion.div>
        </div>

        {/* Central Content */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10"
        >
          <h2 className="text-4xl md:text-7xl font-black text-center mb-10 tracking-tight">
            Ready to bring your <br />
            <span className="text-primary-500">vision to life?</span>
          </h2>
          
          <motion.a 
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex items-center space-x-6 px-16 py-8 glass rounded-full border border-white/10 overflow-hidden"
          >
            <div className="absolute inset-0 bg-primary-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="relative z-10 text-xs font-black uppercase tracking-[0.5em] group-hover:text-black transition-colors">Start a Project</span>
            <ArrowUpRight size={24} className="relative z-10 group-hover:text-black transition-colors group-hover:rotate-45 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
      
      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255,255,255,0.3);
        }
      `}</style>
    </section>
  );
};

export default CTA;
