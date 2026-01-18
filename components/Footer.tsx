
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Instagram, ArrowUp } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-48 pb-12 bg-black border-t border-white/5 relative z-10 overflow-hidden">
      {/* Cinematic Background Heading */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.03] whitespace-nowrap">
        <h2 className="text-[25rem] font-black tracking-tighter text-white font-heading">
          MOEEZ.
        </h2>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-16 mb-32">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-4xl font-black font-heading mb-8 premium-text-hover cursor-pointer tracking-tighter"
            >
              MOEEZ<span className="text-primary-500">.</span>
            </motion.div>
            <p className="text-gray-500 text-lg max-w-sm leading-relaxed mb-10">
              A creative designer and visual engineer dedicated to crafting premium digital experiences that push boundaries.
            </p>
            <div className="flex space-x-4">
              {[Github, Linkedin, Twitter, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-gray-400 hover:text-primary-500 hover:border-primary-500/50 transition-all group">
                  <Icon size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white mb-8">Navigation</h4>
            <div className="flex flex-col space-y-4">
              {NAV_LINKS.map(link => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-sm font-bold text-gray-500 hover:text-white transition-colors w-fit"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Node */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white mb-8">Connection</h4>
            <div className="flex flex-col space-y-4">
              <a href="mailto:connect@moeez.digital" className="text-sm font-bold text-gray-500 hover:text-primary-500 transition-colors">connect@moeez.digital</a>
              <span className="text-sm font-bold text-gray-700">Manhattan, NY</span>
              <button 
                onClick={scrollToTop}
                className="mt-8 flex items-center space-x-3 text-xs font-black uppercase tracking-widest text-primary-500 hover:text-white transition-colors group"
              >
                <span>Back to top</span>
                <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
          <p className="text-gray-700 text-[10px] font-black uppercase tracking-widest mb-4 md:mb-0">
            © {new Date().getFullYear()} MOEEZ STUDIO. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-8 text-[10px] font-black uppercase tracking-widest text-gray-700">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
            <a href="#" className="hover:text-white transition-colors">Manifesto</a>
          </div>
        </div>
      </div>
      
      {/* Aesthetic Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-primary-500/5 to-transparent pointer-events-none" />
    </footer>
  );
};

export default Footer;
