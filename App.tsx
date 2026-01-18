
import React, { useEffect, useState, useContext } from 'react';
import { motion, useScroll, useSpring, AnimatePresence, useTransform } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import CTA from './components/CTA';
import Footer from './components/Footer';
import MouseOrb from './components/MouseOrb';
import Intro from './components/Intro';
import CaseStudy from './components/CaseStudy';
import { PROJECTS } from './constants';
import { PersonalityContext, ProjectActionContext } from './context';

const CinematicBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const { personality } = useContext(PersonalityContext);

  const proColors = ["#000000", "#020810", "#0a0a0a", "#050505", "#000000"];
  const neonColors = ["#000000", "#080110", "#100820", "#05010a", "#000000"];

  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    personality === 'pro' ? proColors : neonColors
  );

  return (
    <motion.div 
      style={{ backgroundColor: bgColor }}
      className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden"
    >
      {/* Base Grid Layer */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-grid-power animate-grid-flow" />
      </div>

      {/* Subtle Atmospheric Glows */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute w-[80vw] h-[80vw] bg-primary-500/20 rounded-full blur-[150px]"
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.03, 0.08, 0.03]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute w-[70vw] h-[70vw] bg-brand-power/20 rounded-full blur-[180px]"
        />
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60" />
    </motion.div>
  );
};

const PersonalityToggle: React.FC = () => {
  const { personality, setPersonality } = useContext(PersonalityContext);

  return (
    <motion.div 
      className="fixed bottom-12 left-1/2 -translate-x-1/2 md:left-auto md:right-12 md:translate-x-0 z-[100]"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 4, type: "spring", stiffness: 100, damping: 20 }}
    >
      <div className="flex items-center p-2 glass rounded-[2.5rem] shadow-[0_0_60px_rgba(0,0,0,1)] border border-white/5">
        <button 
          onClick={() => setPersonality('pro')}
          className={`px-10 py-3.5 rounded-full text-[11px] font-black uppercase tracking-[0.4em] transition-all duration-700 ${personality === 'pro' ? 'bg-primary-500 text-black shadow-neon' : 'text-gray-600 hover:text-gray-400'}`}
        >
          Electric
        </button>
        <button 
          onClick={() => setPersonality('neon')}
          className={`px-10 py-3.5 rounded-full text-[11px] font-black uppercase tracking-[0.4em] transition-all duration-700 ${personality === 'neon' ? 'bg-brand-power text-white shadow-neon' : 'text-gray-600 hover:text-gray-400'}`}
        >
          Pulse
        </button>
      </div>
    </motion.div>
  );
}

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [personality, setPersonality] = useState<'pro' | 'neon'>('pro');
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 80, damping: 40 });

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const href = target.closest('a')?.getAttribute('href');
      if (href?.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }
    };
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  useEffect(() => {
    if (personality === 'neon') {
      document.body.classList.add('theme-neon');
    } else {
      document.body.classList.remove('theme-neon');
    }
  }, [personality]);

  const activeProject = PROJECTS.find(p => p.id === activeProjectId) || null;

  return (
    <PersonalityContext.Provider value={{ personality, setPersonality }}>
      <ProjectActionContext.Provider value={{ setActiveProjectId }}>
        <div className="relative selection:bg-primary-500 selection:text-black">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <Intro key="intro" onComplete={() => setIsLoading(false)} />
            ) : (
              <motion.div 
                key="main-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
              >
                <CinematicBackground />
                <MouseOrb />
                <PersonalityToggle />

                <motion.div 
                  className="fixed top-0 left-0 right-0 h-[3px] bg-primary-500 z-[70] origin-left shadow-[0_0_20px_var(--primary-color)]"
                  style={{ scaleX }}
                />

                <Navbar />
                
                <main className="relative z-10">
                  <Hero />
                  <About />
                  <Services />
                  <Skills />
                  <Projects />
                  <Contact />
                  <CTA />
                </main>

                <Footer />

                <AnimatePresence>
                  {activeProjectId && (
                    <CaseStudy 
                      project={activeProject} 
                      onClose={() => setActiveProjectId(null)} 
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ProjectActionContext.Provider>
    </PersonalityContext.Provider>
  );
};

export default App;
