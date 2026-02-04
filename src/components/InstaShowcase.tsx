"use client";
import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';


const VideoCard = ({ item, activeId, onToggle }: { item: any, activeId: number | null, onToggle: (id: number) => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  
 
  const isPlaying = activeId === item.id;

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(error => console.log("Autoplay prevented", error));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  return (
    <div 
      className="group relative aspect-[9/16] rounded-xl overflow-hidden bg-[#111] border border-white/5 hover:border-[#D4AF37] transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] hover:-translate-y-2 cursor-pointer"
      onClick={() => onToggle(item.id)} 
    >
      {/* 1. ACTUAL VIDEO PLAYER */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        src={item.src}
        playsInline
        loop
        muted={false} 
      />

      {}
      {}
      <div className={`absolute inset-0 z-10 transition-opacity duration-500 ${isPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
         <Image 
            src={item.poster || "https://images.unsplash.com/photo-1503951914875-befbb7135952?q=80&w=2070"} 
            alt={item.title}
            fill
            className="object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
         />
         {/* Dark Shade for text readability */}
         <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>
      </div>

      {}
      {!isPlaying && (
        <div className="absolute inset-0 z-20 flex flex-col justify-between">
          
          {}
          <div className="flex-1 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/90 text-black flex items-center justify-center shadow-lg backdrop-blur-sm transform group-hover:scale-110 transition-transform duration-300 pl-1">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </div>

          {/* Bottom Text Info */}
          <div className="w-full p-4 bg-gradient-to-t from-black/90 to-transparent pt-10">
              <div className="flex items-center gap-2 mb-1">
                <span className="h-px w-6 bg-[#D4AF37]"></span>
                <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest">
                  {item.category}
                </span>
              </div>
              <h3 className="text-white font-serif text-lg leading-tight group-hover:text-[#D4AF37] transition-colors">
                {item.title}
              </h3>
          </div>
        </div>
      )}
    </div>
  );
};

// --- MAIN COMPONENT ---
const InstaShowcase = () => {
  
  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);

  const handleVideoToggle = (id: number) => {
  
    if (activeVideoId === id) {
      setActiveVideoId(null);
    } else {
      setActiveVideoId(id);
    }
  };

  const galleryItems = [
    // --- ROW 1 (VIDEOS) ---
    { id: 1, type: 'video', src: "/videos/reel1.mp4", title: "The Sharp Look", category: "Makeover" },
    { id: 2, type: 'video', src: "/videos/reel2.mp4", title: "Clean Lines", category: "Precision" },
    { id: 3, type: 'video', src: "/videos/reel3.mp4", title: "Premium Fade", category: "Haircut" },
    { id: 4, type: 'video', src: "/videos/reel4.mp4", title: "Keratin Therapy", category: "Treatment" },

    // --- ROW 2 (MIX) ---
    { id: 5, type: 'video', src: "/videos/reel5.mp4", title: "Expert Styling", category: "Professional" },
    { id: 6, type: 'video', src: "/videos/reel6.mp4", title: "Color Transform", category: "Rich Tones" },
    
    // IMAGE POSTS (Ensure files exist in public/images/)
    { id: 7, type: 'image', src: "/images/post1.jpg", title: "Confidence Boost", category: "Grooming" },
    { id: 8, type: 'image', src: "/images/post2.jpg", title: "Daily Essentials", category: "Routine" },

    // --- ROW 3 (MIX) ---
    { id: 9, type: 'video', src: "/videos/reel7.mp4", title: "Client Love", category: "Feedback" },
    { id: 10, type: 'image', src: "/images/post3.jpg", title: "Little Gentleman", category: "Kids Cut" },
    { id: 11, type: 'image', src: "/images/post4.jpg", title: "Signature Class", category: "Quality" },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-black" id="gallery">
      
      {/* === BACKGROUND TEXTURE IMAGE === */}
      <div className="absolute inset-0 z-0">
        <Image src="https://images.unsplash.com/photo-1649006865582-7267627f500c?q=80&w=1161&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // Dark Luxury Texture
          alt="Background Texture"
          fill
          style={{ objectFit: 'cover' }}
          className="opacity-200 color-blend-overlay"
        />
        {/* Dark Overlay to make text readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/90 to-[#050505]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER SECTION */}
        <div className="text-center mb-16">
          <h4 className="text-[#D4AF37] tracking-[0.4em] uppercase text-xs font-bold mb-3">
             Our Latest Work
          </h4>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
            Masterpieces in Motion
          </h2>
          
          {/* Gold Divider */}
          <div className="flex items-center justify-center gap-4 mb-6 opacity-70">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF37]"></div>
            <div className="w-2 h-2 rounded-full bg-[#D4AF37]"></div>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF37]"></div>
          </div>
          
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Real clients, authentic styles. Follow <a href="https://instagram.com/the_hairways_salon" target="_blank" className="text-[#D4AF37] hover:underline cursor-pointer font-medium">@the_hairways_salon</a> for your daily dose of inspiration.
          </p>
        </div>

        {/* === CONTENT GRID === */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {galleryItems.map((item) => (
            <React.Fragment key={item.id}>
              {item.type === 'video' ? (
                // VIDEO CARD 
                <VideoCard 
                  item={item} 
                  activeId={activeVideoId}
                  onToggle={handleVideoToggle}
                />
              ) : (
                // IMAGE CARD 
                <div className="group relative aspect-[9/16] rounded-xl overflow-hidden bg-[#111] border border-white/5 hover:border-[#D4AF37] transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] hover:-translate-y-2 cursor-pointer">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    style={{ objectFit: 'cover' }}
                    className="opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-all"></div>
                  
                  {/* Insta Icon */}
                  <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10 group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full p-4 pt-10">
                    <div className="flex items-center gap-2 mb-1">
                       <span className="h-px w-4 bg-[#D4AF37] transition-all group-hover:w-8"></span>
                       <span className="text-[#D4AF37] text-[9px] font-bold uppercase tracking-widest">
                         {item.category}
                       </span>
                    </div>
                    <h3 className="text-white font-serif text-lg leading-tight group-hover:text-[#D4AF37] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}

          {/* VIEW MORE CARD */}
          <a href="https://instagram.com/the_hairways_salon" target="_blank" rel="noopener noreferrer" className="group relative aspect-[9/16] rounded-xl overflow-hidden border border-[#D4AF37]/30 bg-[#1a1a1a] flex flex-col items-center justify-center text-center hover:bg-[#D4AF37]/5 hover:border-[#D4AF37] transition-all">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
            <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-4 group-hover:bg-[#D4AF37] group-hover:text-black transition-colors duration-300 relative z-10">
              <svg className="w-6 h-6 text-[#D4AF37] group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </div>
            <h3 className="text-[#D4AF37] font-bold text-lg uppercase tracking-widest mb-1 relative z-10">View All</h3>
            <p className="text-gray-500 text-xs tracking-wider relative z-10">on Instagram</p>
          </a>

        </div>
      </div>
    </section>
  );
};

export default InstaShowcase;