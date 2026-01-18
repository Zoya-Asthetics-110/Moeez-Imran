
import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import HologramCard from './HologramCard';

const Projects: React.FC = () => {
  return (
    <section id="work" className="py-40 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-32 flex flex-col md:flex-row justify-between items-end gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-primary-500 font-black tracking-[0.8em] uppercase text-[10px] mb-6 block">Portfolio</span>
            <h2 className="text-6xl md:text-9xl font-black font-heading leading-none tracking-tighter">
              Featured <br /> <span className="text-primary-500">Releases.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="max-w-sm text-gray-500 text-lg leading-relaxed font-medium"
          >
            A curated selection of digital experiences engineered with precision and passion.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-32">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className={idx % 2 !== 0 ? 'md:mt-32' : ''}>
              <HologramCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
