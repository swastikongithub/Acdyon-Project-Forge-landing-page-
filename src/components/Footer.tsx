export default function Footer() {
  return (
    <footer className="w-full border-t border-brand-border/50 py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 opacity-70">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#EDEDED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="#EDEDED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="#EDEDED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="font-display font-medium text-sm tracking-tight text-[#EDEDED]">Forge</span>
        </div>
        <div className="text-xs text-[#8B949E] font-body">
          &copy; {new Date().getFullYear()} Forge Workspace. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
