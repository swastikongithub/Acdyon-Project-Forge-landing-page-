import { motion } from 'framer-motion';
import { Sparkles, Repeat, Rocket, ArrowRight, CheckCircle2 } from 'lucide-react';

const GenerateVisual = () => (
  <div className="mt-6 p-4 rounded-xl bg-[#0E1116] border border-brand-border flex flex-col gap-3 group-hover:border-white/10 transition-colors duration-500">
    <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-brand-bg border border-brand-border/80 shadow-inner">
      <Sparkles className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
      <span className="text-xs font-mono text-[#EDEDED] truncate">Build a dark-mode dash<span className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-brand-accent animate-ping rounded-sm opacity-80"></span></span>
    </div>
  </div>
);

const IterateVisual = () => (
  <div className="mt-6 p-4 rounded-xl bg-[#0E1116] border border-brand-border flex items-center justify-between gap-3 group-hover:border-white/10 transition-colors duration-500">
    <div className="flex-1 flex flex-col gap-1.5 p-2.5 rounded-lg bg-brand-bg border border-brand-border/50 opacity-60">
      <div className="w-5 h-5 rounded bg-white/10 flex items-center justify-center"><div className="w-2 h-2 rounded-sm bg-white/20"></div></div>
      <div className="w-full h-1.5 rounded bg-white/10"></div>
    </div>
    <div className="flex-shrink-0 text-[#525964]">
      <ArrowRight className="w-4 h-4" />
    </div>
    <div className="flex-1 flex flex-col gap-1.5 p-2.5 rounded-lg bg-brand-accent/5 border border-brand-accent/20 relative">
      <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-brand-accent shadow-[0_0_8px_rgba(255,106,61,0.6)]"></div>
      <div className="w-5 h-5 rounded bg-brand-accent/20 flex items-center justify-center"><div className="w-2 h-2 rounded-sm bg-brand-accent/80"></div></div>
      <div className="w-full h-1.5 rounded bg-brand-accent/40"></div>
    </div>
  </div>
);

const ShipVisual = () => (
  <div className="mt-6 p-4 rounded-xl bg-[#0E1116] border border-brand-border flex flex-col gap-2.5 group-hover:border-white/10 transition-colors duration-500">
    <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-brand-bg border border-brand-border/50">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-[#27C93F]"></div>
        <span className="text-xs font-mono text-[#8B949E]">Build passing</span>
      </div>
      <span className="text-[10px] text-[#8B949E]">12s</span>
    </div>
    <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-brand-accent/5 border border-brand-accent/20">
      <div className="flex items-center gap-2">
        <CheckCircle2 className="w-3.5 h-3.5 text-brand-accent" />
        <span className="text-xs font-mono text-brand-accent font-medium">Deployed</span>
      </div>
      <span className="text-[10px] text-brand-accent/70">now</span>
    </div>
  </div>
);

const features = [
  {
    num: "01",
    title: "Generate",
    desc: "Describe what you want and Forge builds it.",
    icon: <Sparkles className="w-5 h-5 text-brand-accent" />,
    visual: <GenerateVisual />
  },
  {
    num: "02",
    title: "Iterate",
    desc: "Modify your product using natural language.",
    icon: <Repeat className="w-5 h-5 text-brand-accent" />,
    visual: <IterateVisual />
  },
  {
    num: "03",
    title: "Ship",
    desc: "Move from idea to deployed product from one workspace.",
    icon: <Rocket className="w-5 h-5 text-brand-accent" />,
    visual: <ShipVisual />
  }
];

export default function Features() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 pt-24 pb-12 md:pb-16 border-t border-brand-border/50 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {features.map((feature, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4 group cursor-default"
          >
            <div className="flex items-center gap-4 border-b border-brand-border pb-4">
              <span className="font-mono text-sm text-[#8B949E] bg-white/5 px-2 py-1 rounded">
                {feature.num}
              </span>
              <div className="p-2 rounded-lg bg-brand-accent/10 border border-brand-accent/20">
                {feature.icon}
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-display text-xl font-semibold text-white mb-2 tracking-tight">
                {feature.title}
              </h3>
              <p className="font-body text-[#9CA3AF] text-base leading-relaxed">
                {feature.desc}
              </p>
              {feature.visual}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
