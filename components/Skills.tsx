
import React from 'react';
import { motion } from 'framer-motion';
import { Figma, Code, Terminal, Database, Cpu, Globe } from 'lucide-react';
import { SKILLS } from '../constants';

const iconMap: Record<string, any> = {
  "UI / UX Design": Figma,
  "Branding & Visual Identity": Cpu,
  "Web Design": Globe,
  "Motion & Interaction Design": Code,
  "Photoshop": Database,
  "Illustrator": Terminal,
  "Figma": Figma,
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-40 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-primary-500 font-black tracking-[0.8em] uppercase text-[10px] mb-6 block"
          >
            Competencies
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-heading tracking-tighter"
          >
            My Expert <span className="text-primary-500">Toolkit</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {SKILLS.map((skill, idx) => {
            const Icon = iconMap[skill.name] || Code;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="group p-8 glass rounded-[2rem] border border-white/5 hover:border-primary-500/30 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary-500 group-hover:text-black transition-all duration-500">
                  <Icon size={32} />
                </div>
                <h3 className="text-lg font-bold mb-6 text-white/90">{skill.name}</h3>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-primary-500"
                  />
                </div>
                <div className="mt-3 text-[10px] font-black uppercase tracking-widest text-gray-600 text-right">
                  {skill.level}% Mastery
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
