import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'py-5 bg-transparent text-white'}`}>
      <nav className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-12">
        <a href="#about" className="flex items-center gap-3 group">
          <div className={`h-9 md:h-10 px-3 py-1 rounded border flex items-center font-display font-black tracking-tighter text-sm transition-colors ${isScrolled ? 'border-black/10 bg-black text-white' : 'border-white/30 bg-white/10 text-white'}`}>
            Dalmi Seo
          </div>
        </a>

        {/* Desktop Nav */}
        <div className={`hidden md:flex items-center gap-8 font-label text-xs uppercase tracking-widest ${isScrolled ? 'text-black' : 'text-white'}`}>
          <a href="#about" className="hover:text-[#0266ff] transition-colors py-1">About</a>
          <a href="#projects" className="hover:text-[#0266ff] transition-colors py-1">Work</a>
          <a href="#skills" className="hover:text-[#0266ff] transition-colors py-1">Skills</a>
          <a href="#experience" className="hover:text-[#0266ff] transition-colors py-1">Experience</a>
          <button 
            onClick={onOpenResume}
            className="hover:text-[#0266ff] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">description</span>
            Resume
          </button>
          <a 
            href="#contact" 
            className={`px-5 py-2.5 rounded-full font-medium transition-all shadow-sm ${
              isScrolled 
                ? 'bg-[#00020a] text-white hover:bg-[#0266ff]' 
                : 'bg-white text-[#00020a] hover:bg-[#0266ff] hover:text-white'
            }`}
          >
            Contact
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-2 rounded-lg ${isScrolled ? 'text-black' : 'text-white'}`}
          aria-label="Toggle navigation menu"
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#00020a]/95 backdrop-blur-xl text-white px-6 py-8 border-b border-white/10 flex flex-col gap-6 font-label text-sm uppercase tracking-wider">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0266ff]">About</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0266ff]">Work</a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0266ff]">Skills</a>
          <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0266ff]">Experience</a>
          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenResume(); }}
            className="text-left flex items-center gap-2 hover:text-[#0266ff]"
          >
            <span className="material-symbols-outlined text-lg">description</span>
            Resume Preview
          </button>
          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenContact(); }}
            className="w-full py-3 bg-[#0266ff] text-white text-center rounded-full font-medium"
          >
            Contact Me
          </button>
        </div>
      )}
    </header>
  );
};
