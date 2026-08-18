import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 pt-24 md:pt-32 pb-12 md:pb-20 flex flex-col items-center text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center"
      >
        <div className="font-mono text-xs md:text-sm font-medium tracking-widest text-brand-accent uppercase mb-6 flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
          AI Development Workspace
        </div>
        
        <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
          Build faster.<br className="hidden md:block" /> Ship sooner.
        </h1>
        
        <p className="font-body text-lg md:text-xl text-[#9CA3AF] max-w-2xl mx-auto mb-10 leading-relaxed">
          Describe your product idea in plain language and get a working UI in seconds. 
          Iterate instantly, then ship directly from one workspace.
        </p>
        
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-accent to-brand-glow text-white font-medium text-base md:text-lg px-8 py-4 rounded-xl shadow-[0_0_30px_rgba(255,106,61,0.25)] transition-all hover:shadow-[0_0_50px_rgba(255,106,61,0.4)] border border-[#FFA385]/20 overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Start Building
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </span>
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
        </motion.button>
      </motion.div>
    </section>
  );
}
