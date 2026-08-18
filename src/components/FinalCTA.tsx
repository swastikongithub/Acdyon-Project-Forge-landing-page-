import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 pt-12 md:pt-16 pb-24 md:pb-32 flex flex-col items-center text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-8">
          Your next product starts here.
        </h2>
        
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
