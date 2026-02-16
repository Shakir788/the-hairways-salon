"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import MenuBook from './MenuBook'; // Naya component import kiya hai

const Hero = () => {
  // Book kholne aur band karne ki state
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
        {/* Background Image (LOCAL IMAGE FIX) */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.jpg"
            alt="Luxury Salon Background"
            fill
            style={{ objectFit: 'cover' }}
            className="opacity-80" 
          />
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 max-w-6xl mx-auto flex flex-col items-center">
          
          {/* Top Tagline */}
          <h2 className="text-[#D4AF37] tracking-[0.4em] uppercase text-xs md:text-sm font-medium mb-10 animate-fade-in-up opacity-80">
            Luxury Men's Grooming
          </h2>
          
          {/* MAIN LOGO BLOCK */}
          <div className="mb-12 flex flex-col items-start relative animate-fade-in-up delay-100">
            
            {/* 'THE' - Left Aligned over H */}
            <span className="text-[#D4AF37] text-lg md:text-xl font-medium tracking-[0.3em] mb-[-5px] ml-1">
              THE
            </span>
            
            {/* 'HAIRWAYS' - Spaced Out & White */}
            <h1 className="text-5xl md:text-8xl font-bold font-serif text-white tracking-[0.2em] leading-none drop-shadow-2xl">
              HAIRWAYS
            </h1>
            
            {/* 'SALON' - Centered & Gold */}
            <span className="text-[#D4AF37] text-lg md:text-3xl font-light tracking-[0.8em] mt-3 w-full text-center border-t border-[#D4AF37]/30 pt-4">
              SALON
            </span>
          </div>
          
          {/* Tagline */}
          <p className="text-gray-300 text-lg md:text-2xl font-light italic mb-12 opacity-90 animate-fade-in-up delay-200">
            "Style. Precision. Confidence."
          </p>

          {/* Buttons (CLICK FIX: Added relative, z-50, and pointer-events-auto) */}
          <div className="relative z-50 pointer-events-auto flex flex-col md:flex-row gap-6 animate-fade-in-up delay-300">
            <a href="#contact" className="px-10 py-4 bg-[#D4AF37] text-black font-bold uppercase tracking-widest hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg shadow-[#D4AF37]/20">
              Book Appointment
            </a>
            
            {/* VIEW MENU BUTTON (Ab ye book open karega) */}
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="px-10 py-4 border border-white/30 text-white font-bold uppercase tracking-widest hover:border-[#D4AF37] hover:text-[#D4AF37] hover:bg-black/50 transition-all duration-300 backdrop-blur-sm cursor-pointer"
            >
              View Menu
            </button>
          </div>
        </div>
      </section>

      {/* Ye rahi hamari 3D Menu Book */}
      <MenuBook isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

export default Hero;