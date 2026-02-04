"use client";
import React from 'react';
import Image from 'next/image';

const Contact = () => {
  // Salon Booking WhatsApp Link
  const createSalonWhatsAppLink = () => {
    const message = `Hello Hairways Salon,\nI have a query regarding your services.\nPlease assist me.`;
    return `https://wa.me/919906926244?text=${encodeURIComponent(message)}`;
  };

  return (
    <section className="relative py-24 bg-[#050505] text-white overflow-hidden" id="contact">
      
      {/* === BACKGROUND IMAGE === */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1524230616393-d6229fcd2eff?q=80&w=1170&auto=format&fit=crop" 
          alt="Luxury Barber Background"
          fill
          style={{ objectFit: 'cover' }}
          className="opacity-30 grayscale" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-black/50"></div>
      </div>

      {/* Top Golden Glow Line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* === LEFT SIDE: INFO & HOURS === */}
          <div className="space-y-10">
            <div>
              <h4 className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm mb-4 font-bold animate-pulse">
                Visit Us
              </h4>
              <h2 className="text-5xl font-serif font-bold mb-4 leading-tight">
                Ready for your <br/> New Look?
              </h2>
              <div className="w-20 h-1 bg-[#D4AF37] rounded-full"></div>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {/* Contact Details */}
              <div className="space-y-6">
                
                {/* Location */}
                <ContactItem 
                  icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>}
                  title="Location"
                >
                  <p>Nowpora, Bandipora,<br/>Jammu and Kashmir</p>
                </ContactItem>

                {/* Call Us */}
                <ContactItem 
                  icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>}
                  title="Call Us"
                >
                  <p>+91 99069 26244</p>
                </ContactItem>

                {/* Follow Us */}
                 <div className="flex items-start gap-4 group">
                   <div className="p-3 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-300">
                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect></svg>
                   </div>
                   <div>
                     <h5 className="text-lg font-bold text-white mb-1">Follow Us</h5>
                     <a href="https://instagram.com/the_hairways_salon" target="_blank" className="text-gray-400 hover:text-[#D4AF37] transition-colors underline-offset-4 hover:underline">
                       @the_hairways_salon
                     </a>
                   </div>
                 </div>
              </div>

              {/* Working Hours (FIXED LAYOUT) */}
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-[#D4AF37]/50 transition-colors">
                <h5 className="text-lg font-bold text-[#D4AF37] mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  Working Hours
                </h5>
                <ul className="space-y-4 text-sm text-gray-300">
                  {/* Clean Single Line for Open Days */}
                  <li className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-gray-400">Wed - Mon:</span>
                    <span className="font-medium text-white tracking-wide">9:00 AM - 8:00 PM</span>
                  </li>
                  {/* Highlight Closed Day */}
                  <li className="flex justify-between items-center pt-1">
                    <span className="text-gray-400">Tuesday:</span>
                    <span className="font-bold text-red-400 bg-red-500/10 px-3 py-1 rounded text-[10px] uppercase tracking-wider border border-red-500/20">
                      Closed
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* === RIGHT SIDE: BOOKING CARD === */}
          <div className="relative p-10 rounded-3xl border border-[#D4AF37] bg-gradient-to-b from-[#D4AF37]/20 via-black/80 to-black backdrop-blur-xl text-center shadow-[0_0_60px_rgba(212,175,55,0.15)] transform hover:scale-[1.02] transition-all duration-500 animate-float">
            
            <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#D4AF37]/50"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#D4AF37]/50"></div>

            <h3 className="text-3xl font-serif font-bold text-white mb-4">Book Your Slot</h3>
            <p className="text-gray-300 mb-8 leading-relaxed">
              "Experience the best men's grooming in Bandipora. Home services also available."
            </p>

            <a 
              href={createSalonWhatsAppLink()}
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] hover:bg-[#1ebd59] text-white font-bold uppercase tracking-widest rounded-xl transition-all shadow-lg hover:shadow-[#25D366]/50 overflow-hidden"
            >
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-40 group-hover:animate-shine"></div>
              <svg className="w-6 h-6 relative z-10" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              <span className="relative z-10">Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper Component for Contact Items
const ContactItem = ({ icon, title, children }: any) => (
  <div className="flex items-start gap-4 group">
    <div className="p-3 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-300">
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">{icon}</svg>
    </div>
    <div>
      <h5 className="text-lg font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors">{title}</h5>
      <div className="text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors">{children}</div>
    </div>
  </div>
);

export default Contact;