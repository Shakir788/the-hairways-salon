"use client";
import React from 'react';
import Image from 'next/image';
import { services } from '@/data/services';

const Combos = () => {
  // Data Filtering
  const premiumCombo = services.combos.find(c => c.name.includes('Complete')); 
  const standardCombos = services.combos.filter(c => !c.name.includes('Complete'));

  // === NEW PROFESSIONAL WHATSAPP LINK ===
  const createWhatsAppLink = (packageName: string, price: string) => {
    // Professional Message Format
    const message = `Hello Hairways Salon,\nI would like to book an appointment.\n\n*Package:* ${packageName}\n*Price:* ₹${price}\n\nPlease let me know the available time slots.`;
    
    // Updated Number: 9906926244
    return `https://wa.me/919906926244?text=${encodeURIComponent(message)}`;
  };

  return (
    <section className="py-24 px-4 bg-[#050505] relative overflow-hidden" id="packages">
      
      {/* === BACKGROUND IMAGE === */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1621607505145-a022ec52de64?q=80&w=1170&auto=format&fit=crop" 
          alt="Barber Shop Background"
          fill
          style={{ objectFit: 'cover' }}
          className="opacity-40" 
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-black/40"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[#D4AF37] tracking-[0.4em] uppercase text-sm mb-3 font-bold">
            Offers & Deals
          </h2>
          <h3 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">
            Signature Packages
          </h3>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto"></div>
        </div>

        {/* === PART 1: STANDARD COMBOS (UPAR) === */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 relative z-20">
          {standardCombos.map((combo, index) => (
            <div 
              key={index} 
              className="relative p-6 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md flex flex-col hover:border-[#D4AF37]/50 hover:bg-black/80 transition-all duration-300 group hover:-translate-y-2 z-20"
            >
              <h4 className="text-xl font-serif font-bold text-gray-100 mb-4 h-14 flex items-center justify-center text-center">
                {combo.name}
              </h4>
              
              <div className="text-center mb-6 border-b border-white/10 pb-4">
                <span className="text-lg text-gray-500">₹</span>
                <span className="text-4xl font-bold text-[#D4AF37]">
                  {combo.price}
                </span>
              </div>

              <ul className="space-y-3 flex-grow mb-6 px-2">
                {combo.includes.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-400 group-hover:text-gray-200">
                    <span className="text-[#D4AF37] mt-1">•</span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CLICK FIX: Button Link with New Number */}
              <a 
                href={createWhatsAppLink(combo.name, combo.price)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center py-3 border border-[#D4AF37]/30 text-[#D4AF37] font-bold uppercase text-xs tracking-widest rounded-lg hover:bg-[#D4AF37] hover:text-black transition-colors cursor-pointer relative z-30"
              >
                Book Now
              </a>
            </div>
          ))}
        </div>

        {/* === PART 2: BEST VALUE (NICHE) === */}
        {premiumCombo && (
          <div className="flex justify-center relative z-20">
            <div className="relative w-full max-w-4xl p-8 md:p-12 rounded-3xl border-2 border-[#D4AF37] bg-gradient-to-b from-[#D4AF37]/20 to-black/90 backdrop-blur-xl shadow-[0_0_60px_rgba(212,175,55,0.2)] flex flex-col md:flex-row items-center gap-8 transform hover:scale-[1.01] transition-transform duration-500 z-20">
              
              {/* Badge */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-black px-8 py-2 text-sm font-extrabold uppercase tracking-[0.2em] rounded-full shadow-lg z-30">
                ⭐ Ultimate Experience ⭐
              </div>

              {/* Left Side: Info */}
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
                  {premiumCombo.name}
                </h4>
                <p className="text-gray-300 italic text-lg mb-6">"The complete royal treatment. Hair, Beard, Skin & Spa included."</p>
                <div className="inline-flex items-baseline gap-1 bg-black/40 px-6 py-2 rounded-lg border border-white/10">
                  <span className="text-xl text-gray-400">₹</span>
                  <span className="text-6xl font-extrabold text-[#D4AF37] drop-shadow-md">
                    {premiumCombo.price}
                  </span>
                </div>
              </div>

              {/* Right Side: Features & Button */}
              <div className="flex-1 w-full border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
                <ul className="grid grid-cols-2 gap-x-4 gap-y-3 mb-8">
                  {premiumCombo.includes.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-200">
                      <span className="text-[#D4AF37] bg-[#D4AF37]/20 rounded-full p-1">✓</span> {feature}
                    </li>
                  ))}
                </ul>
                
                {/* CLICK FIX: Premium Button Link with New Number */}
                <a 
                   href={createWhatsAppLink(premiumCombo.name, premiumCombo.price)}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="w-full block text-center py-5 bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-sm rounded-xl hover:bg-white hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] transition-all cursor-pointer relative z-30"
                >
                  Book VIP Experience
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Combos;