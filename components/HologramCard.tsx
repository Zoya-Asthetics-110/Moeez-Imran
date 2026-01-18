
import React, { useRef, useState, useContext } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { ProjectActionContext } from '../context';

interface HologramCardProps {
  project: Project;
}

const HologramCard: React.FC<HologramCardProps> = ({ project }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { setActiveProjectId } = useContext(ProjectActionContext);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);
  
  const layer1X = useTransform(mouseXSpring, [-0.5, 0.5], ["-20px", "20px"]);
  const layer1Y = useTransform(mouseYSpring, [-0.5, 0.5], ["-20px", "20px"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div 
      className="relative group perspective-1000"
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => setActiveProjectId(project.id)}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative aspect-[16/10] md:aspect-[16/9] rounded-[3rem] overflow-hidden glass border border-white/5 bg-black transition-all duration-700 group-hover:border-primary-500/50 group-hover:shadow-[0_0_100px_rgba(0,224,255,0.15)] cursor-none"
      >
        {/* Persistent Digital Artifacts */}
        <div className="absolute inset-0 pointer-events-none z-20 opacity-[0.1] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-screen" />
        <div className="hologram-line z-30" />

        {/* Core Image Container */}
        <div className="absolute inset-0 z-0 scale-110">
          <motion.img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-all duration-1000 saturate-[0.2] group-hover:saturate-100"
          />
          <div className="absolute inset-0 mix-blend-screen opacity-0 group-hover:opacity-20 transition-opacity duration-1000 bg-gradient-to-tr from-red-500/20 via-transparent to-blue-500/20 translate-x-1 translate-y-1" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        {/* Floating Headers */}
        <motion.div 
          style={{ x: layer1X, y: layer1Y, translateZ: '70px' }}
          className="absolute top-10 left-10 z-30 flex flex-col pointer-events-none"
        >
          <span className="text-primary-500 font-black text-[11px] uppercase tracking-[0.5em] mb-3 drop-shadow-neon">
            {project.category}
          </span>
          <h3 className="text-5xl font-black font-heading tracking-tight text-white group-hover:text-primary-400 transition-colors duration-500">
            {project.title}
          </h3>
        </motion.div>

        {/* Action Reveal */}
        <motion.div 
          style={{ translateZ: '100px' }}
          className="absolute top-10 right-10 z-40"
        >
          <div className="w-16 h-16 glass rounded-3xl flex items-center justify-center text-white border border-white/10 group-hover:bg-primary-500 group-hover:text-black group-hover:border-primary-500 shadow-neon transition-all duration-700">
            <ArrowUpRight size={28} className="group-hover:scale-110" />
          </div>
        </motion.div>

        {/* Cinematic Meta Data */}
        <div className="absolute bottom-10 left-10 right-10 z-30" style={{ transform: 'translateZ(50px)' }}>
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-gray-400 text-base mb-8 max-w-[85%] leading-relaxed font-medium">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3 mb-10">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-4 py-1.5 bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-primary-300 border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center space-x-4 text-primary-500 text-[11px] font-black uppercase tracking-[0.4em] group/btn">
                  <span className="group-hover/btn:translate-x-2 transition-transform duration-500">Decrypt Case Study</span>
                  <div className="h-[2px] flex-1 bg-white/5 relative overflow-hidden">
                    <motion.div 
                      className="absolute inset-0 bg-primary-500"
                      initial={{ x: '-100%' }}
                      animate={{ x: '0%' }}
                      transition={{ duration: 0.8, ease: "circOut" }}
                    />
                  </div>
                  <ArrowUpRight size={18} className="group-hover/btn:rotate-45 transition-transform duration-500" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* High Intensity Glow Border */}
        <div className="absolute inset-0 rounded-[3rem] border border-primary-500/0 group-hover:border-primary-500/30 transition-colors duration-1000" />
      </motion.div>
    </motion.div>
  );
};

export default HologramCard;
