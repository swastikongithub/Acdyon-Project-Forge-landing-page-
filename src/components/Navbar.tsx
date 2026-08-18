import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-full flex items-center justify-between px-6 py-6 max-w-7xl mx-auto z-50"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-glow flex items-center justify-center shadow-[0_0_15px_rgba(255,106,61,0.4)]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="font-display font-bold text-xl tracking-tight text-white">Forge</span>
      </div>
      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-accent to-brand-glow text-white text-sm font-medium px-4 py-2 rounded-lg shadow-[0_0_15px_rgba(255,106,61,0.25)] transition-all hover:shadow-[0_0_25px_rgba(255,106,61,0.4)] border border-[#FFA385]/20 overflow-hidden"
      >
        <span className="relative z-10">Start Building</span>
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </motion.button>
    </motion.header>
  );
}
