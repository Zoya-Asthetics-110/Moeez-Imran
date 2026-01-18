
import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { X, ArrowRight, ShieldCheck, Zap, Layers, Cpu } from 'lucide-react';
import { Project } from '../types';

interface CaseStudyProps {
  project: Project | null;
  onClose: () => void;
}

const CaseStudy: React.FC<CaseStudyProps> = ({ project, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    container: containerRef,
  });

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [project]);

  if (!project) return null;

  const headerOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const headerScale = useTransform(scrollYProgress, [0, 0.15], [1, 1.1]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1000] bg-black overflow-hidden flex flex-col"
    >
      {/* Close Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={onClose}
        className="fixed top-10 right-10 z-[1010] w-16 h-16 glass rounded-full flex items-center justify-center text-white border border-white/10 hover:bg-primary-500 hover:text-black hover:border-primary-500 transition-all duration-500 shadow-neon"
      >
        <X size={32} />
      </motion.button>

      <div ref={containerRef} className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth custom-scrollbar">
        {/* Hero Section */}
        <section className="relative h-screen w-full flex items-center justify-center">
          <motion.div 
            style={{ opacity: headerOpacity, scale: headerScale }}
            className="absolute inset-0 z-0"
          >
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover opacity-40 saturate-[0.2]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </motion.div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="text-primary-500 font-black tracking-[0.8em] uppercase text-xs mb-8 block"
            >
              Case Study Analysis
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-7xl md:text-9xl font-black font-heading leading-tight mb-8"
            >
              {project.title.split(' ').map((word, i) => (
                <span key={i} className={i % 2 !== 0 ? 'text-gradient-power' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1 >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 100 }}
              transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
              className="h-1 bg-primary-500 mx-auto shadow-neon mb-12"
            />
          </div>

          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30"
          >
            <span className="text-[10px] font-black uppercase tracking-widest text-white mb-4 block">Scroll to Decrypt</span>
            <div className="w-px h-12 bg-white mx-auto" />
          </motion.div>
        </section>

        {/* Narrative Flow */}
        <div className="container mx-auto px-6 py-40">
          <div className="max-w-5xl mx-auto space-y-60">
            
            {/* The Challenge */}
            <section className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center space-x-4 mb-10 text-primary-500">
                  <ShieldCheck size={24} />
                  <span className="font-black text-[10px] uppercase tracking-[0.6em]">Phase 01: The Problem</span>
                </div>
                <h2 className="text-5xl font-black mb-10">Confronting the <span className="text-primary-500">Constraint</span>.</h2>
                <p className="text-gray-400 text-2xl leading-relaxed font-medium">
                  {project.challenge}
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                className="glass aspect-video rounded-[3rem] overflow-hidden border border-white/5"
              >
                <img src={project.gallery?.[0] || project.image} className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000" />
              </motion.div>
            </section>

            {/* The Solution */}
            <section className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                className="lg:order-last glass aspect-video rounded-[3rem] overflow-hidden border border-white/5"
              >
                <img src={project.gallery?.[1] || project.image} className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center space-x-4 mb-10 text-brand-power">
                  <Cpu size={24} />
                  <span className="font-black text-[10px] uppercase tracking-[0.6em] text-brand-power">Phase 02: Architecture</span>
                </div>
                <h2 className="text-5xl font-black mb-10">Engineering <span className="text-brand-power">Elegance</span>.</h2>
                <p className="text-gray-400 text-2xl leading-relaxed font-medium">
                  {project.solution}
                </p>
              </motion.div>
            </section>

            {/* The Result */}
            <section className="text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
              >
                <div className="inline-flex items-center space-x-4 mb-10 text-brand-cyan">
                  <Zap size={24} />
                  <span className="font-black text-[10px] uppercase tracking-[0.6em]">Phase 03: Equilibrium</span>
                </div>
                <h2 className="text-6xl md:text-8xl font-black mb-16">The <span className="text-brand-cyan drop-shadow-neon">Legacy</span>.</h2>
                <p className="text-white text-3xl md:text-4xl leading-snug font-black italic border-y border-white/10 py-20 mb-20">
                  "{project.impact}"
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-10 py-4 glass rounded-2xl text-xs font-black uppercase tracking-[0.4em] text-primary-500">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </section>
          </div>
        </div>

        {/* Footer Navigation */}
        <section className="py-40 bg-white/5">
          <div className="container mx-auto px-6 text-center">
            <h4 className="text-[10px] font-black uppercase tracking-[1em] text-gray-500 mb-8">Evolution Continued</h4>
            <button 
              onClick={onClose}
              className="text-5xl md:text-7xl font-black text-white hover:text-primary-500 transition-colors flex items-center justify-center mx-auto group"
            >
              <span>Return to Core</span>
              <ArrowRight size={60} className="ml-8 -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
            </button>
          </div>
        </section>
      </div>

      {/* Progress Bar */}
      <motion.div 
        style={{ scaleX: scrollYProgress }}
        className="fixed bottom-0 left-0 right-0 h-2 bg-primary-500 origin-left z-[1020] shadow-neon"
      />
    </motion.div>
  );
};

export default CaseStudy;
