"use client";
import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

const AiBarber = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hello! I'm Stylo. Confused about your hairstyle? Ask me anything! ✂️" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  // === AUTO WELCOME TIMER ===
  useEffect(() => {
    const timer = setTimeout(() => {
      // Sirf tab dikhao agar chat band hai
      if (!isOpen) {
        setShowWelcome(true);
      }
    }, 3000); 
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = input;
    
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Network error. Try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const toggleChat = () => {
    // Agar Welcome message khula hai, to usse band kar do
    if (showWelcome) {
      setShowWelcome(false);
    }
    // Chat toggle karo
    setIsOpen(!isOpen);
  };

  return (
    // MAIN CONTAINER (Fixed at Bottom Right)
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end font-sans">
      
      {/* === WELCOME BUBBLE === */}
      <div 
        className={`absolute bottom-[80px] right-0 z-40 mb-2 max-w-[200px]
          transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)] origin-bottom-right
          ${showWelcome && !isOpen 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-0 translate-y-10 pointer-events-none'
          }`}
      >
        <div className="bg-[#D4AF37] text-black text-xs font-bold px-4 py-3 rounded-xl rounded-br-none shadow-xl border border-white relative">
          Hey! 👋 I'm Stylo.<br/>Need a haircut suggestion?
          
          <button 
            onClick={(e) => { e.stopPropagation(); setShowWelcome(false); }}
            className="absolute -top-2 -left-2 w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-[10px] border border-[#D4AF37] hover:scale-110 transition-transform"
          >
            ✕
          </button>
        </div>
      </div>

      {/* === CHAT WINDOW === */}
      {/* NOTE: Is div par {isOpen && ...} NAHI lagana hai.
          Agar hum conditional rendering karenge to close animation play hone se pehle hi element gayab ho jayega.
          Hum CSS classes se hide/show handle kar rahe hain.
      */}
      <div 
        className={`absolute bottom-[80px] right-0 w-80 h-[400px] 
          bg-[#121212] border border-[#D4AF37] rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50
          transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)] origin-bottom-right
          ${isOpen 
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 scale-0 translate-y-10 pointer-events-none'
          }`}
      >
        {/* Header */}
        <div className="bg-[#D4AF37] p-4 flex justify-between items-center text-black">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-black border-2 border-white overflow-hidden relative">
              <Image src="/images/stylo.png" alt="Stylo AI" fill className="object-cover"/>
            </div>
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider">Stylo</h4>
              <p className="text-[10px] font-medium opacity-80">AI Grooming Expert</p>
            </div>
          </div>
          {/* Header Close Button (Same function as Toggle) */}
          <button onClick={toggleChat} className="text-black hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0a0a0a] custom-scrollbar">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="w-6 h-6 rounded-full overflow-hidden relative mr-2 mt-1 border border-[#D4AF37]/50 flex-shrink-0">
                  <Image src="/images/stylo.png" alt="AI" fill className="object-cover" />
                </div>
              )}
              <div className={`max-w-[80%] p-3 text-xs leading-relaxed shadow-md ${
                msg.role === 'user' 
                  ? 'bg-[#D4AF37] text-black rounded-2xl rounded-tr-none font-medium' 
                  : 'bg-[#1f1f1f] text-gray-200 border border-white/10 rounded-2xl rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          
          {/* Loading Animation */}
          {loading && (
             <div className="flex justify-start items-center">
               <div className="w-6 h-6 rounded-full overflow-hidden relative mr-2 border border-[#D4AF37]/50">
                  <Image src="/images/stylo.png" alt="AI" fill className="object-cover" />
               </div>
               
               <div className="bg-[#1f1f1f] border border-white/10 px-4 py-2 rounded-2xl rounded-tl-none flex items-center justify-center">
                 <svg className="w-5 h-5 text-[#D4AF37] animate-spin" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.3 2.3c-.3 0-.6.1-.8.4L.8 7.4c-.4.4-.4 1.1 0 1.6l4.6 4.6c-.5 1.4-1.6 2.5-3 3-.7.2-1.3-.2-1.6-.9-.3-.8.1-1.6.9-2 .2-.1.3-.3.3-.5 0-.2-.1-.4-.3-.5-.2-.1-.5-.1-.6.1-1.2.6-1.8 1.9-1.4 3.2.4 1.3 1.6 2.2 3 2.2 1.5 0 2.8-1.1 3-2.5l5.8 5.8c.2.2.5.3.8.3.3 0 .6-.1.8-.4l4.7-4.7c.4-.4.4-1.1 0-1.6l-4.6-4.6c.5-1.4 1.6-2.5 3-3 .7-.2 1.3.2 1.6.9.3.8-.1 1.6-.9 2-.2.1-.3.3-.3.5 0 .2.1.4.3.5.2.1.5.1.6-.1 1.2-.6 1.8-1.9 1.4-3.2-.4-1.3-1.6-2.2-3-2.2-1.5 0-2.8 1.1-3 2.5L9.5 2.7c-.2-.2-.5-.3-.8-.3zM7.5 7.5L5 5l1.5-1.5 2.5 2.5-1.5 1.5zm9 9l2.5 2.5-1.5 1.5-2.5-2.5 1.5-1.5z"/>
                 </svg>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 bg-[#121212] border-t border-white/10 flex gap-2">
          <input 
            type="text" 
            className="flex-1 bg-[#1a1a1a] text-white text-xs rounded-full px-4 py-3 focus:outline-none focus:border-[#D4AF37] border border-white/5 transition-colors placeholder-gray-500"
            placeholder="Ask about haircuts..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend} 
            disabled={loading} 
            className="p-3 bg-[#D4AF37] rounded-full text-black hover:bg-white hover:scale-105 transition-all disabled:opacity-50 shadow-lg"
          >
            <svg className="w-4 h-4 transform rotate-90" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>
          </button>
        </div>
      </div>

      {/* === TOGGLE BUTTON === */}
      <button 
        onClick={toggleChat}
        className="w-16 h-16 bg-[#D4AF37] rounded-full shadow-[0_0_40px_rgba(212,175,55,0.5)] flex items-center justify-center text-black hover:scale-110 transition-transform duration-300 group border-2 border-white/50 relative z-50 overflow-hidden"
      >
        {/* Stylo Image (Jab Chat Band ho) */}
        <div className={`absolute inset-0 transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}>
           <Image src="/images/stylo.png" alt="Chat" fill className="object-cover"/>
        </div>
        
        {/* Cross Icon (Jab Chat Khuli ho) */}
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 transform ${isOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'}`}>
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
        </div>
        
        {/* Notification Badge */}
        {!isOpen && !showWelcome && (
          <span className="absolute top-0 right-0 flex h-4 w-4 z-10">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
          </span>
        )}
      </button>

    </div>
  );
};

export default AiBarber;