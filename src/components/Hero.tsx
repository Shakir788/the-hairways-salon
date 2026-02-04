"use client";
import React from 'react';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Salon Background"
          fill
          style={{ objectFit: 'cover' }}
          className="opacity-40" 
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
          {/* Change: tracking-tight hata kar tracking-[0.2em] kiya hai */}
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

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-6 animate-fade-in-up delay-300">
          <a href="#contact" className="px-10 py-4 bg-[#D4AF37] text-black font-bold uppercase tracking-widest hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg shadow-[#D4AF37]/20">
            Book Appointment
          </a>
          <a href="#services" className="px-10 py-4 border border-white/30 text-white font-bold uppercase tracking-widest hover:border-[#D4AF37] hover:text-[#D4AF37] hover:bg-black/50 transition-all duration-300 backdrop-blur-sm">
            View Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;