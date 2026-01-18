
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code, Palette, Smartphone, Zap, Briefcase } from 'lucide-react';
import { SERVICES } from '../constants';

const iconMap: Record<string, any> = {
  Code: Code,
  Figma: Palette,
  Smartphone: Smartphone,
  Briefcase: Briefcase,
  Zap: Zap,
};

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const xMove = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.section 
      ref={sectionRef}
      style={{ opacity }}
      id="services" 
      className="py-24 bg-transparent relative z-10"
    >
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.span
            variants={cardVariants}
            className="text-primary-500 font-bold tracking-widest uppercase text-xs mb-3 block"
          >
            My Specialties
          </motion.span>
          <motion.h2
            variants={cardVariants}
            className="text-4xl md:text-5xl font-bold font-heading"
          >
            How I Can Help You
          </motion.h2>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          style={{ x: xMove }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon] || Code;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="group p-8 glass rounded-3xl hover:border-primary-500/50 transition-all cursor-default"
              >
                <div className="w-14 h-14 bg-primary-900/20 text-primary-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary-400 transition-colors">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Services;
