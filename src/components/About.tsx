"use client";
import React from 'react';
import Image from 'next/image';

const About = () => {
  return (
    <section className="py-24 px-6 bg-black relative overflow-hidden" id="about">
      
      {/* === PREMIUM BACKGROUND TEXTURE === */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://plus.unsplash.com/premium_photo-1677444204875-f42713e1fac9?q=80&w=687&auto=format&fit=crop" 
          alt="Luxury Background Texture"
          fill
          style={{ objectFit: 'cover' }}
          className="opacity-20 grayscale" 
        />
      </div>

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37] opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 z-0"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* LEFT: IMAGE BLOCK (UPDATED PHOTO) */}
          <div className="relative group">
            <div className="relative h-[600px] w-full rounded-lg overflow-hidden border border-[#D4AF37]/20 shadow-2xl shadow-[#D4AF37]/5">
              <Image
                src="/images/about-action.jpg" // NEW LOCAL IMAGE
                alt="The Hairways Expertise"
                fill
                style={{ objectFit: 'cover' }}
                className="group-hover:scale-105 transition-transform duration-700"
              />
              {/* Dark Overlay for better contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>
            
            {/* Badge (EST. 2025) */}
            <div className="absolute -bottom-6 -right-6 bg-[#D4AF37] text-black p-6 rounded-lg shadow-xl hidden md:block border-4 border-black">
              <p className="text-3xl font-bold font-serif leading-none">EST.</p>
              <p className="text-xl font-extrabold tracking-widest mt-1">2025</p>
            </div>
          </div>

          {/* RIGHT: STORY CONTENT */}
          <div className="flex flex-col h-full justify-center">
            <h2 className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm mb-4 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-[#D4AF37]"></span>
              The Vision
            </h2>
            
            <h3 className="text-4xl md:text-5xl font-bold mb-8 text-white font-serif leading-tight">
              More Than Just A <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F7E7CE]">
                Haircut.
              </span>
            </h3>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              "At The Hairways Salon, we believe grooming is an art form. It's about confidence, precision, and finding the style that defines you."
            </p>

            <div className="mb-10 border-l-4 border-[#D4AF37] pl-6 py-3 bg-[#D4AF37]/5 rounded-r-lg">
              <p className="text-white italic text-lg leading-relaxed">
                Founded with a mission to bring world-class grooming standards and the latest international trends to Bandipora.
              </p>
            </div>

            {/* Icons List */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-12">
              {[
                "Certified Stylist", 
                "Premium Products", 
                "Hygienic Environment", 
                "Modern Techniques"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 group">
                  <span className="flex-shrink-0 w-2 h-2 bg-[#D4AF37] rounded-full shadow-[0_0_10px_#D4AF37] group-hover:scale-125 transition-transform"></span>
                  <span className="text-gray-300 text-xs tracking-widest uppercase font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Arhaan Signature */}
            <div className="mt-auto text-right group">
              <p className="text-[#D4AF37] text-3xl md:text-5xl font-light italic inline-block border-b border-[#D4AF37]/30 pb-2 font-serif tracking-wide opacity-90 group-hover:opacity-100 transition-opacity">
                Arhaan
              </p>
              <p className="text-gray-500 text-[10px] tracking-[0.3em] uppercase mt-3">Founder & Lead Stylist</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;