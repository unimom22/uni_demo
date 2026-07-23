import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <section id="about" className="relative min-h-screen flex flex-col justify-end bg-vibrant-gradient text-white overflow-hidden pt-28 pb-12">
      {/* Background radial glow overlays */}
      <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[80%] h-[80%] bg-white blur-[160px] rounded-full"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#0266ff] blur-[140px] rounded-full"></div>
      </div>

      <div className="relative z-10 px-6 md:px-12 w-full max-w-7xl mx-auto flex-1 flex flex-col justify-end">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-8">
          <div className="max-w-4xl">
            <p className="font-label text-xs md:text-sm tracking-[0.3em] uppercase mb-6 text-white/80 font-medium">
              Service Planner & Product Manager
            </p>
            <h1 className="text-hero-sub font-display mb-6 tracking-tight">
              IDEAS THAT <span className="italic font-normal text-white/90">TRANSFORM</span><br />
              USER EXPERIENCES.
            </h1>
          </div>
          
          <div className="hidden md:flex flex-col gap-2 text-right">
            <p className="font-label text-xs opacity-70 tracking-widest">BASED IN SEOUL</p>
            <p className="font-label text-xs opacity-70 tracking-widest">©2024 PORTFOLIO</p>
          </div>
        </div>

        {/* Big Name Banner */}
        <div className="border-t border-white/20 pt-6 md:pt-8">
          <h2 className="text-giant font-display uppercase m-0 leading-none tracking-tighter select-none">
            DALMI SEO
          </h2>
        </div>
      </div>

      {/* Vertical Scroll Indicator */}
      <div className="absolute right-8 md:right-12 bottom-1/3 flex flex-col items-center gap-4 hidden lg:flex">
        <span className="font-label text-[10px] rotate-90 uppercase tracking-[0.25em] text-white/70 whitespace-nowrap mb-12">
          Scroll to explore
        </span>
        <div className="w-[1px] h-28 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};
