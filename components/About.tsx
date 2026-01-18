
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1, 0.98]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.section 
      ref={sectionRef}
      style={{ scale, opacity }}
      id="about" 
      className="py-40 bg-black relative z-10"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border border-white/5 bg-neutral-900">
              <img 
                src="https://images.unsplash.com/photo-1519085185758-261bd042ee8b?auto=format&fit=crop&q=80&w=1000" 
                alt="Profile" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>
            
            <div className="absolute -bottom-10 -right-10 glass p-10 rounded-[2rem] border border-white/10 hidden md:block">
              <span className="text-5xl font-black text-primary-500 block mb-1">05+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Years Experience</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-primary-500 font-black tracking-[0.5em] uppercase text-[12px] mb-6 block">Biography</span>
            <h2 className="text-5xl md:text-7xl font-black font-heading leading-tight mb-12">
              Transforming raw ideas into <span className="text-white">polished</span> digital artifacts.
            </h2>
            <div className="space-y-8">
              <p className="text-gray-400 text-xl leading-relaxed">
                I am a multidisciplinary designer based in the digital realm. My philosophy revolves around the intersection of <span className="text-white font-bold">utility</span> and <span className="text-white font-bold">beauty</span>.
              </p>
              <p className="text-gray-500 text-lg leading-relaxed">
                Over the last 5 years, I've collaborated with global brands and agile startups to deliver products that don't just work—they inspire. I specialize in crafting design systems that scale and experiences that resonate.
              </p>
            </div>

            <div className="mt-16 flex gap-12">
              <div>
                <p className="text-white font-black text-4xl mb-1">42</p>
                <p className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Projects Completed</p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div>
                <p className="text-white font-black text-4xl mb-1">100%</p>
                <p className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
