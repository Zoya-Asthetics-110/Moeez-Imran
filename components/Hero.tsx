
import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowDown, 
  Github, 
  Linkedin, 
  Twitter, 
  Sparkles,
  Figma,
  Code,
  Cpu,
  Zap
} from 'lucide-react';
import MagneticText from './MagneticText';
import { PersonalityContext } from '../context';

const FloatingTool = ({ Icon, x, y, delay = 0 }: { Icon: any, x: string, y: string, delay?: number }) => (
  <motion.div
    className="absolute z-0 hidden lg:flex items-center justify-center"
    style={{ left: x, top: y }}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: 0.3, 
      scale: 1,
      y: [0, -20, 0],
    }}
    transition={{
      opacity: { duration: 1, delay },
      scale: { duration: 1, delay },
      y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: delay * 0.5 }
    }}
    whileHover={{ 
      scale: 1.08, 
      opacity: 0.9,
      filter: "brightness(1.2)",
      boxShadow: "0 0 30px 10px rgba(0, 224, 255, 0.4)",
      transition: { duration: 0.25 }
    }}
  >
    <div className="p-5 glass rounded-2xl border border-white/10 text-primary-500 cursor-pointer">
      <Icon size={24} />
    </div>
  </motion.div>
);

const Hero: React.FC = () => {
  const { personality } = useContext(PersonalityContext);

  const titleWords = ["Moeez", "The", "Creative", "Designer"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.5
      }
    }
  };

  const itemVariants = {
    hidden: { y: 100, opacity: 0, rotateX: -45 },
    visible: { 
      y: 0, 
      opacity: 1, 
      rotateX: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-transparent"
    >
      {/* Floating Tool Icons */}
      <FloatingTool Icon={Figma} x="15%" y="25%" delay={1} />
      <FloatingTool Icon={Code} x="80%" y="30%" delay={1.2} />
      <FloatingTool Icon={Cpu} x="20%" y="70%" delay={1.4} />
      <FloatingTool Icon={Zap} x="75%" y="65%" delay={1.6} />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="flex flex-col items-center text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="mb-12 px-8 py-2.5 glass rounded-full border border-white/5 shadow-2xl flex items-center gap-3"
          >
            <Sparkles size={14} className="text-primary-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.6em] text-white/70">
              Transforming Ideas into Digital Reality
            </span>
          </motion.div>

          <h1 className="text-6xl md:text-[8.5rem] font-black font-heading leading-[0.85] mb-12 tracking-tighter">
            <div className="flex flex-wrap justify-center gap-x-6 md:gap-x-10">
              {titleWords.map((word, i) => (
                <motion.div key={i} variants={itemVariants}>
                  <MagneticText
                    className={`
                      ${(word === 'Moeez' || word === 'Creative') ? 'text-gradient-power' : 'text-white'}
                      cursor-default
                    `}
                    strength={35}
                    radius={250}
                  >
                    {word}
                  </MagneticText>
                </motion.div>
              ))}
            </div>
          </h1>

          <motion.p 
            variants={itemVariants}
            className="max-w-3xl text-xl md:text-2xl text-gray-400 mb-16 leading-relaxed font-medium"
          >
            Specializing in <span className="text-white font-bold">immersive interfaces</span> and <span className="text-white font-bold">strategic visual engineering</span>. Based in the digital frontier.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-8"
          >
            <a href="#work" className="px-12 py-6 bg-primary-500 hover:bg-white text-black rounded-full font-black text-xs uppercase tracking-[0.4em] transition-all hover:-translate-y-2 active:scale-95 shadow-[0_0_40px_rgba(0,224,255,0.4)]">
              Explore Portfolio
            </a>
            <a href="#contact" className="px-12 py-6 glass hover:bg-white/10 text-white rounded-full font-black text-xs uppercase tracking-[0.4em] transition-all hover:-translate-y-2 active:scale-95 border border-white/5">
              Get In Touch
            </a>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="mt-32 flex space-x-10 text-gray-500"
          >
            {[Github, Linkedin, Twitter].map((Icon, idx) => (
              <motion.a 
                key={idx} 
                href="#" 
                className="hover:text-primary-500 transition-all"
                whileHover={{ 
                  scale: 1.08, 
                  filter: "brightness(1.2)",
                  boxShadow: "0 0 20px rgba(0, 224, 255, 0.4)",
                  transition: { duration: 0.25 }
                }}
              >
                <Icon size={28} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }} 
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} 
            className="mt-24 opacity-20"
          >
            <ArrowDown size={32} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
