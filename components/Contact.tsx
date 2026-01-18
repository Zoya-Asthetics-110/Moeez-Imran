
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setTimeout(() => setIsSent(false), 5000);
    }, 2500);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="contact" className="py-40 bg-black relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              visible: { transition: { staggerChildren: 0.2 } }
            }}
          >
            <div className="flex items-center space-x-3 mb-8 text-primary-500">
              <ShieldCheck size={20} className="animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">Secure Terminal</span>
            </div>
            
            <SectionHeader 
              subtitle="Initialize Connection" 
              title="Architecting the next breakthrough." 
            />
            
            <motion.p variants={fadeUp} className="text-gray-500 mb-16 max-w-md leading-relaxed text-xl">
              Currently accepting <span className="text-white font-bold">high-impact</span> collaborations. Establish a secure link to discuss your strategic objectives.
            </motion.p>

            <div className="space-y-10">
              {[
                { icon: Mail, label: "Encrypted Mail", value: "connect@moeez.digital" },
                { icon: MapPin, label: "HQ Node", value: "Manhattan, New York" }
              ].map((item, idx) => (
                <motion.div key={idx} variants={fadeUp} className="flex items-center space-x-8 group">
                  <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center text-primary-500 transition-all duration-700 group-hover:bg-primary-500 group-hover:text-black shadow-[0_0_30px_rgba(0,0,0,1)] border border-white/5 group-hover:border-primary-500">
                    <item.icon size={32} className="group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-2">{item.label}</p>
                    <p className="text-2xl font-black tracking-tight text-white group-hover:text-primary-500 transition-colors">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass p-12 md:p-16 rounded-[4rem] border border-white/5 shadow-[0_50px_100px_rgba(0,0,0,1)] relative overflow-hidden"
          >
            {/* Cinematic Background Pulse */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-500/5 blur-[100px] -z-10 animate-aura-breathe" />
            
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="relative group">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] block mb-4 transition-colors group-focus-within:text-primary-500">Designation</label>
                  <input 
                    required
                    type="text" 
                    placeholder="IDENTIFY YOURSELF" 
                    className="w-full px-8 py-6 bg-white/5 border border-white/10 rounded-3xl focus:outline-none focus:border-primary-500 transition-all text-white placeholder:text-gray-800 focus:ring-[15px] focus:ring-primary-500/10 font-bold tracking-widest text-sm"
                  />
                </div>
                <div className="relative group">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] block mb-4 transition-colors group-focus-within:text-primary-500">Comm Node</label>
                  <input 
                    required
                    type="email" 
                    placeholder="EMAIL@PROTOCOL.COM" 
                    className="w-full px-8 py-6 bg-white/5 border border-white/10 rounded-3xl focus:outline-none focus:border-primary-500 transition-all text-white placeholder:text-gray-800 focus:ring-[15px] focus:ring-primary-500/10 font-bold tracking-widest text-sm"
                  />
                </div>
              </div>
              <div className="relative group">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] block mb-4 transition-colors group-focus-within:text-primary-500">Manifest</label>
                <textarea 
                  required
                  rows={6}
                  placeholder="TRANSMIT YOUR PROJECT SPECIFICATIONS..." 
                  className="w-full px-8 py-6 bg-white/5 border border-white/10 rounded-3xl focus:outline-none focus:border-primary-500 transition-all text-white resize-none placeholder:text-gray-800 focus:ring-[15px] focus:ring-primary-500/10 font-bold tracking-widest text-sm"
                ></textarea>
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.02, y: -5 }}
                whileTap={{ scale: 0.95 }}
                disabled={isSubmitting || isSent}
                type="submit"
                className={`w-full py-8 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.6em] transition-all flex items-center justify-center space-x-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-2 ${
                  isSent 
                    ? 'bg-primary-500 text-black border-primary-500' 
                    : 'bg-white text-black border-white hover:bg-primary-500 hover:border-primary-500'
                }`}
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-6 h-6 border-3 border-black/20 border-t-black rounded-full"
                  />
                ) : isSent ? (
                  <>
                    <span>LINK ESTABLISHED</span>
                    <CheckCircle2 size={24} />
                  </>
                ) : (
                  <>
                    <span>TRANSMIT DATA</span>
                    <Send size={22} className="group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
