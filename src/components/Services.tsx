"use client";
import React from 'react';
import Image from 'next/image';
import { services } from '@/data/services';

const Services = () => {
  return (
    <section className="bg-black text-white relative" id="services">
      
      {/* HEADER SECTION */}
      <div className="py-24 text-center relative z-10 bg-black">
        <h2 className="text-[#D4AF37] tracking-[0.4em] uppercase text-sm mb-3 animate-fade-in-up">
          Our Expertise
        </h2>
        <h3 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
          Service Menu
        </h3>
        <p className="text-gray-400 max-w-2xl mx-auto px-6 italic">
          "Experience the art of grooming with our premium range of services designed for the modern gentleman."
        </p>
      </div>

      {/* === ZONE 1: HAIR & STYLING (UPDATED IMAGE) === */}
      <ServiceZone 
        title="Cuts & Styling"
        subtitle="Precision grooming for a sharp look."
        image="/images/services-bg.jpg" // Local image path updated
        align="left"
      >
        <ServiceList category="Signature Grooming" items={services.grooming} />
      </ServiceZone>

      {/* === ZONE 2: THERAPY & COLOR === */}
      <ServiceZone 
        title="Treatment & Color"
        subtitle="Revitalize your hair with expert care."
        image="https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=2072&auto=format&fit=crop"
        align="right"
      >
        <ServiceList category="Advanced Treatments" items={services.advancedHair} />
        <ServiceList category="Hair Spa Therapy" items={services.hairSpa} />
        <ServiceList category="Professional Coloring" items={services.hairColor} />
      </ServiceZone>

      {/* === ZONE 3: SKIN & FACIALS === */}
      <ServiceZone 
        title="Skin & Facials"
        subtitle="Glow with confidence."
        image="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop"
        align="left"
      >
        <ServiceList category="Facial Treatments" items={services.facials} />
        
        {/* Hydra Facial Highlight Box */}
        <div className="mb-8 mt-6">
           <h4 className="text-xl font-bold text-[#D4AF37] mb-4 border-l-4 border-[#D4AF37] pl-4">
            Special Upgrade
           </h4>
           <div className="p-5 border border-[#D4AF37] bg-[#D4AF37]/10 rounded-lg relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
            <div className="flex justify-between items-center">
                <div>
                    <h4 className="text-lg font-serif text-white mb-1">Hydra Facial Technology</h4>
                    <p className="text-gray-400 text-xs italic">Add to any facial for instant glow</p>
                </div>
                <span className="text-[#D4AF37] font-bold text-xl">+ ₹1000</span>
            </div>
           </div>
        </div>

        <ServiceList category="Clean-Up & D-Tan" items={services.cleanup} />
      </ServiceZone>

    </section>
  );
};

// --- SUB COMPONENTS ---

const ServiceZone = ({ title, subtitle, image, children, align }: any) => (
  <div className="relative min-h-screen flex items-center py-20 overflow-hidden">
    
    {/* Background Image */}
    <div className="absolute inset-0 z-0">
      <Image 
        src={image} 
        alt={title} 
        fill 
        className="object-cover opacity-30" 
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"></div>
    </div>

    <div className={`container mx-auto px-6 relative z-10 flex ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
      <div className="max-w-4xl w-full p-2 md:p-8">
        <h3 className="text-[#D4AF37] font-bold uppercase tracking-widest text-sm mb-2">{subtitle}</h3>
        <h2 className="text-4xl md:text-6xl font-serif text-white mb-10">{title}</h2>
        
        <div className="space-y-8">
          {children}
        </div>
      </div>
    </div>
  </div>
);

const ServiceList = ({ category, items }: any) => (
  <div className="mb-8">
    <h4 className="text-xl font-bold text-white mb-4 border-l-4 border-[#D4AF37] pl-4">
      {category}
    </h4>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((item: any, index: number) => (
        <div 
          key={index} 
          className="group flex justify-between items-center p-4 border border-white/10 bg-white/5 rounded-lg hover:border-[#D4AF37] hover:bg-black transition-all duration-300 cursor-default"
        >
          <span className="text-gray-300 font-medium text-sm md:text-base group-hover:text-white transition-colors">
            {item.name}
          </span>
          <span className="text-[#D4AF37] font-bold text-lg">
            ₹{item.price}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default Services;