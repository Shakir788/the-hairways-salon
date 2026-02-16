"use client";
import React, { useRef, useState } from 'react';
import ReactFlipBook from 'react-pageflip';

const HTMLFlipBook = ReactFlipBook as any;

const Page = React.forwardRef((props: any, ref: any) => {
  return (
    <div className="demoPage bg-[#0a0a0a] shadow-2xl flex flex-col overflow-hidden border border-white/5" ref={ref}>
      {props.children}
    </div>
  );
});
Page.displayName = 'Page';

const MenuBook = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [loading, setLoading] = useState(true);

  const playFlipSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log("Sound error", e));
    }
  };

  if (!isOpen) return null;

  const pages = [1, 2, 3, 4, 5, 6];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 transition-all duration-500">
      
      {/* LUXURY CLOSE BUTTON */}
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 w-14 h-14 bg-gradient-to-br from-[#D4AF37] to-[#AA8919] rounded-full text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all font-bold z-50 shadow-[0_0_20px_rgba(212,175,55,0.4)] cursor-pointer group"
      >
        <span className="text-2xl group-hover:rotate-90 transition-transform duration-300">✕</span>
      </button>

      {/* Sound Effect */}
      <audio ref={audioRef} src="/sounds/flip.mp3" preload="auto"></audio>

      {/* THE 3D BOOK WITH DYNAMIC GLOW */}
      <div className="animate-fade-in-up relative">
        
        {/* Animated Background Glow */}
        <div className="absolute -inset-4 bg-[#D4AF37]/20 blur-3xl rounded-full animate-pulse pointer-events-none"></div>

        <HTMLFlipBook 
          width={400} 
          height={566} 
          size="stretch"
          minWidth={280}
          maxWidth={450}
          minHeight={396}
          maxHeight={636}
          showCover={true}
          useMouseEvents={true}
          onFlip={playFlipSound} 
          // Advanced styling for the book edges
          className="shadow-[0_0_60px_rgba(0,0,0,0.8)] rounded-sm overflow-hidden"
          style={{ boxShadow: '0 0 50px rgba(212, 175, 55, 0.2)' }}
        >
          {pages.map((pageNum) => (
            <Page key={pageNum}>
              <div className="relative w-full h-full bg-[#111]">
                <img 
                  src={`/images/brochure${pageNum}.jpg`} 
                  alt={`Hairways Brochure Page ${pageNum}`} 
                  className="w-full h-full object-contain pointer-events-none"
                  onLoad={() => pageNum === 1 && setLoading(false)}
                />
                
                {/* Subtle Page Overlay for Realistic Paper Look */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10 pointer-events-none"></div>
              </div>
            </Page>
          ))}
        </HTMLFlipBook>
        
        {/* Instruction Tooltip */}
        <p className="text-[#D4AF37]/60 text-[10px] uppercase tracking-[0.3em] text-center mt-8 animate-bounce font-medium">
          Drag corners to flip pages
        </p>
      </div>
      
    </div>
  );
};

export default MenuBook;