import React from 'react';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#00020a] py-12 text-white/50 border-t border-white/10">
      <div className="px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="px-3 py-1 bg-white/10 border border-white/20 rounded font-display font-black text-white text-xs tracking-tight">
            Dalmi Seo
          </div>
          <span className="font-label text-xs uppercase tracking-widest text-white/40">Service Planner & PM</span>
        </div>

        <p className="font-label text-[11px] uppercase tracking-widest text-center">
          © 2024 DALMI SEO. ALL RIGHTS RESERVED.
        </p>

        <div className="flex items-center gap-6 font-label text-[11px] uppercase tracking-widest text-white/70">
          <button 
            onClick={onOpenResume} 
            className="hover:text-white transition-colors cursor-pointer"
          >
            RESUME
          </button>
          <a 
            href="mailto:dalmi.seo@example.com" 
            className="hover:text-white transition-colors"
          >
            EMAIL
          </a>
          <button 
            onClick={scrollToTop} 
            className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer flex items-center justify-center ml-2"
            title="Scroll to top"
          >
            <span className="material-symbols-outlined text-sm">arrow_upward</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
