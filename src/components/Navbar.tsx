"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// --- SUB-COMPONENT: BOOKING FORM MODAL ---
const BookingModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    service: 'Haircut',
    date: '',
    time: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // WhatsApp Message Format
    const message = `Hello Hairways Salon,\nI would like to book an appointment.\n\n👤 *Name:* ${formData.name}\n✂️ *Service:* ${formData.service}\n📅 *Date:* ${formData.date}\n⏰ *Time:* ${formData.time}\n\nPlease confirm my slot.`;
    
    // Redirect to WhatsApp
    const url = `https://wa.me/919906926244?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    onClose(); // Close modal after booking
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop (Dark & Blur) */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div className="relative bg-[#121212] border border-[#D4AF37] w-full max-w-md rounded-2xl p-8 shadow-[0_0_50px_rgba(212,175,55,0.2)] animate-fade-in-up">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-serif font-bold text-[#D4AF37]">Book Appointment</h3>
          <p className="text-gray-400 text-xs tracking-wider uppercase mt-2">Reserve your exclusive slot</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Name Input */}
          <div>
            <label className="block text-gray-400 text-xs uppercase font-bold mb-2">Your Name</label>
            <input 
              type="text" 
              required
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-gray-600"
              placeholder="Ex. Aamir"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          {/* Service Dropdown */}
          <div>
            <label className="block text-gray-400 text-xs uppercase font-bold mb-2">Select Service</label>
            <select 
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] appearance-none cursor-pointer"
              value={formData.service}
              onChange={(e) => setFormData({...formData, service: e.target.value})}
            >
              <option value="Haircut">Haircut (Fade/Classic)</option>
              <option value="Beard Grooming">Beard Grooming & Shape</option>
              <option value="Facial">Facial & Skin Care</option>
              <option value="Hair Color">Hair Color / Highlights</option>
              <option value="Keratin Treatment">Keratin Treatment</option>
              <option value="Groom Package">Full Grooming Package</option>
              <option value="Kids Haircut">Kids Haircut</option>
            </select>
          </div>

          {/* Date & Time Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-xs uppercase font-bold mb-2">Date</label>
              <input 
                type="date" 
                required
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] [color-scheme:dark]"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs uppercase font-bold mb-2">Time</label>
              <input 
                type="time" 
                required
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] [color-scheme:dark]"
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
              />
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            className="w-full bg-[#D4AF37] hover:bg-[#b5952f] text-black font-bold py-4 rounded-lg uppercase tracking-widest text-sm transition-all duration-300 mt-4 shadow-lg hover:shadow-[#D4AF37]/40"
          >
            Confirm via WhatsApp
          </button>
        </form>

      </div>
    </div>
  );
};

// --- MAIN NAVBAR COMPONENT ---
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal State

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Packages', href: '#packages' },
    { name: 'Portfolio', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-lg border-b border-[#D4AF37]/20' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          {/* LOGO */}
          <Link href="/" className="relative group">
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#D4AF37] tracking-[0.15em] uppercase">
              The Hairways
            </h1>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all duration-300 group-hover:w-full"></span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <Link 
                key={item.name}
                href={item.href} 
                className="text-sm font-medium text-gray-300 hover:text-[#D4AF37] uppercase tracking-widest transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D4AF37] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* BOOK NOW BUTTON (Triggers Modal) */}
          <div className="hidden md:block">
             <button 
               onClick={() => setIsModalOpen(true)}
               className="px-6 py-2 border border-[#D4AF37] text-[#D4AF37] text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
             >
               Book Now
             </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-t border-white/10 flex flex-col items-center py-8 space-y-6 shadow-2xl h-screen">
            {navLinks.map((item) => (
              <Link 
                key={item.name}
                href={item.href} 
                className="text-lg text-white hover:text-[#D4AF37] font-serif tracking-widest"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <button 
                onClick={() => {
                  setIsOpen(false);
                  setIsModalOpen(true);
                }}
                className="px-8 py-3 bg-[#D4AF37] text-black font-bold uppercase tracking-widest mt-4"
            >
                Book Now
            </button>
          </div>
        )}
      </nav>

      {/* RENDER MODAL */}
      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Navbar;