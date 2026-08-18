import { motion } from 'framer-motion';
import { Terminal, FileCode, FolderClosed, Sparkles, MessageSquare, ChevronRight, LayoutDashboard, BarChart3, Users } from 'lucide-react';

export default function ProductPreview() {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 md:px-6 pb-24 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        {/* Ambient Ember Glow */}
        <div className="absolute inset-0 bg-brand-accent/20 blur-[100px] md:blur-[140px] rounded-full pointer-events-none transform -translate-y-10 scale-95" />
        
        {/* Main App Frame */}
        <div className="relative rounded-2xl md:rounded-3xl bg-brand-bg border border-brand-border overflow-hidden shadow-2xl flex flex-col group transition-all duration-700 hover:shadow-[0_0_80px_rgba(255,106,61,0.15)] hover:border-brand-accent/30">
          
          {/* Top Window Chrome */}
          <div className="h-12 bg-[#0E1116] border-b border-brand-border flex items-center px-4 justify-between select-none">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>
            <div className="font-mono text-xs text-[#8B949E] px-3 py-1 bg-brand-panel rounded-md border border-brand-border flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-brand-accent" />
              project-alpha / dashboard
            </div>
            <div className="w-16" /> {/* Spacer for symmetry */}
          </div>
          
          {/* Workspace Layout */}
          <div className="flex flex-col md:flex-row h-[850px] md:h-[650px] bg-brand-bg">
            
            {/* Left Sidebar - Hidden on mobile */}
            <div className="hidden md:flex w-64 bg-[#0E1116] border-r border-brand-border flex-col p-4 select-none">
              <div className="text-xs font-mono font-medium text-[#8B949E] uppercase tracking-wider mb-4 flex items-center gap-2">
                <FolderClosed className="w-4 h-4" />
                Explorer
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-[#EDEDED] py-1.5 px-2 bg-white/5 rounded-md cursor-default">
                  <ChevronRight className="w-4 h-4 text-[#8B949E]" />
                  <FolderClosed className="w-4 h-4 text-[#6E8CFF]" />
                  <span>src</span>
                </div>
                <div className="pl-6 space-y-1">
                  <div className="flex items-center gap-2 text-sm text-[#8B949E] py-1.5 px-2 hover:text-[#EDEDED] cursor-default transition-colors">
                    <FileCode className="w-4 h-4 text-[#FFBD2E]" />
                    <span>App.tsx</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#brand-accent] py-1.5 px-2 bg-brand-accent/10 text-brand-accent rounded-md border border-brand-accent/20 cursor-default">
                    <FileCode className="w-4 h-4 text-brand-accent" />
                    <span>Dashboard.tsx</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#8B949E] py-1.5 px-2 hover:text-[#EDEDED] cursor-default transition-colors">
                    <Terminal className="w-4 h-4 text-white" />
                    <span>analytics.config.ts</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Chat Panel */}
            <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-brand-border bg-brand-panel flex flex-col">
              <div className="p-4 border-b border-brand-border flex items-center gap-2 text-sm font-medium text-[#EDEDED]">
                <MessageSquare className="w-4 h-4 text-[#8B949E]" />
                Forge Assistant
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto space-y-6">
                {/* User Prompt */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#8B949E]">
                    <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-white text-[10px]">U</div>
                    You
                  </div>
                  <div className="bg-brand-bg border border-brand-border p-3 rounded-lg text-sm text-[#EDEDED] leading-relaxed">
                    Create a responsive analytics dashboard with a revenue chart, active user metrics, and a recent activity table. Make it look premium.
                  </div>
                </div>
                
                {/* Assistant Response */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-brand-accent">
                    <div className="w-5 h-5 rounded-full bg-brand-accent flex items-center justify-center text-white text-[10px] shadow-[0_0_8px_rgba(255,106,61,0.5)]">
                      <Sparkles className="w-3 h-3" />
                    </div>
                    Forge
                  </div>
                  <div className="p-3 rounded-lg text-sm text-[#8B949E] leading-relaxed bg-brand-accent/5 border border-brand-accent/10">
                    I've generated a premium analytics dashboard component for you. It includes responsive metric cards and a mock revenue chart.
                    <br /><br />
                    <span className="text-brand-syntax font-mono text-xs flex items-center gap-1 mt-2">
                      <Terminal className="w-3 h-3" /> Wrote Dashboard.tsx
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Input Area */}
              <div className="p-4 bg-[#0E1116] border-t border-brand-border">
                <div className="bg-brand-bg border border-brand-border rounded-lg p-2.5 flex items-center gap-2">
                  <div className="flex-1 text-sm text-[#8B949E] font-body truncate px-1">
                    Iterate on this design...
                  </div>
                  <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-[#8B949E]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Main Editor / Preview Area */}
            <div className="flex-1 flex flex-col bg-brand-bg relative overflow-hidden">
              <div className="flex border-b border-brand-border bg-[#0E1116]">
                <div className="px-4 py-2 border-r border-brand-border text-sm font-medium text-[#8B949E] hover:text-[#EDEDED] transition-colors cursor-pointer flex items-center gap-2">
                  Code
                </div>
                <div className="px-4 py-2 border-b-2 border-brand-accent text-sm font-medium text-white bg-brand-bg flex items-center gap-2 relative">
                  <span className="absolute inset-0 bg-brand-accent/5 pointer-events-none"></span>
                  Preview
                </div>
              </div>
              
              <div className="flex-1 p-6 md:p-8 flex items-center justify-center bg-[radial-gradient(#1c2026_1px,transparent_1px)] [background-size:20px_20px]">
                {/* Generated UI Preview Mockup */}
                <div className="w-full max-w-lg bg-[#0E1116] border border-brand-border rounded-xl shadow-xl overflow-hidden flex flex-col group-hover:border-white/10 transition-colors duration-500">
                  <div className="p-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                    <div className="font-display font-medium text-white text-lg">Analytics Overview</div>
                    <div className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-[#8B949E]">Last 30 Days</div>
                  </div>
                  
                  <div className="p-5 grid grid-cols-2 gap-4">
                    <div className="bg-brand-bg border border-white/5 rounded-lg p-4 flex flex-col gap-1 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-3 opacity-20"><LayoutDashboard className="w-8 h-8 text-brand-syntax" /></div>
                      <span className="text-xs font-medium text-[#8B949E]">Total Revenue</span>
                      <span className="font-display text-2xl text-white font-semibold">$124,500</span>
                      <span className="text-xs text-[#27C93F] font-medium">+14.2%</span>
                    </div>
                    <div className="bg-brand-bg border border-white/5 rounded-lg p-4 flex flex-col gap-1 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-3 opacity-20"><Users className="w-8 h-8 text-brand-accent" /></div>
                      <span className="text-xs font-medium text-[#8B949E]">Active Users</span>
                      <span className="font-display text-2xl text-white font-semibold">12,840</span>
                      <span className="text-xs text-[#27C93F] font-medium">+5.4%</span>
                    </div>
                  </div>
                  
                  <div className="p-5 pt-0">
                    <div className="h-32 w-full bg-brand-bg border border-white/5 rounded-lg relative flex items-end p-4 gap-2">
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                         <BarChart3 className="w-16 h-16 text-white/5" />
                      </div>
                      {/* Fake Chart Bars */}
                      {[40, 70, 45, 90, 65, 85, 120].map((h, i) => (
                        <div key={i} className="flex-1 bg-gradient-to-t from-brand-accent/20 to-brand-accent rounded-t-sm" style={{ height: `${h}%`, opacity: 0.8 + (i * 0.05) }}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </motion.div>
    </section>
  );
}
