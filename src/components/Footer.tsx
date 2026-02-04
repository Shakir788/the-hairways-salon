"use client";
import React from 'react';
import Image from 'next/image';

const Footer = () => {
  // Developer WhatsApp Link (Tera Number: 9520292346)
  const createDevWhatsAppLink = () => {
    const message = `Hi OneLinkStudio,\nI saw your work on The Hairways website and want to discuss a project.`;
    return `https://wa.me/919520292346?text=${encodeURIComponent(message)}`;
  };

  return (
    <footer className="relative py-16 bg-[#050505] text-white overflow-hidden border-t border-[#D4AF37]/30">
      
      {/* === BACKGROUND IMAGE === */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1596362601603-b74f6ef166e4?q=80&w=1026&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
          alt="Footer BG"
          fill
          style={{ objectFit: 'cover' }}
          className="opacity-25 grayscale" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/95 to-black/50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row justify-between items-center gap-10">
        
        {/* === 1. LOGO STYLE (TERA WALA DESIGN) === */}
        <div className="text-center md:text-left group cursor-default">
          {/* 'The' - Chhota aur Gold */}
          <div className="text-[#D4AF37] text-[10px] font-bold tracking-[0.3em] uppercase mb-[-4px] ml-1 transition-all duration-300 group-hover:tracking-[0.5em]">
            The
          </div>
          
          {/* 'HAIRWAYS' - Bada aur White */}
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-widest uppercase relative z-10 drop-shadow-lg">
            Hairways
          </h2>
          
          {/* 'SALON' - Spacing wala */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent my-1"></div>
          <div className="text-gray-400 text-[10px] font-medium tracking-[0.6em] uppercase text-center md:text-justify flex justify-between w-full opacity-80 group-hover:opacity-100 group-hover:text-[#D4AF37] transition-all duration-300">
            <span>S</span><span>A</span><span>L</span><span>O</span><span>N</span>
          </div>
        </div>
        
        {/* === 2. LINKS === */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm text-gray-400 font-medium tracking-widest">
          {['Home', 'About', 'Services', 'Packages', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="relative hover:text-white transition-colors duration-300 uppercase text-xs group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D4AF37] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* === 3. COPYRIGHT & ONE LINK STUDIO === */}
        <div className="text-gray-500 text-xs text-center md:text-right leading-relaxed">
          <p className="mb-2">© {new Date().getFullYear()} All Rights Reserved.</p>
          
          <div className="inline-flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:border-[#D4AF37]/50 hover:bg-black transition-all duration-300">
            <span className="opacity-50">Designed by</span>
            <a 
              href={createDevWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#D4AF37] font-bold tracking-wide hover:text-white transition-colors cursor-pointer flex items-center gap-1"
            >
              OneLinkStudio
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;