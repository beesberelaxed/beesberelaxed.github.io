
import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, Sparkles, Heart } from 'lucide-react';
import { HeroSlide } from '../App';

interface HeroProps {
  onOpenModal: () => void;
  onNavigate: (id: string) => void;
  slides: HeroSlide[];
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal, onNavigate, slides }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [badgeState, setBadgeState] = useState(0);
  const [isBadgeHovered, setIsBadgeHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    if (slides.length === 0 || isPaused) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 15000); // 15s rotation for smoother feel

    return () => clearInterval(interval);
  }, [slides.length, activeIndex, isPaused]);

  useEffect(() => {
    const badgeInterval = setInterval(() => {
      setBadgeState((prev) => (prev === 0 ? 1 : 0));
    }, 5000); // Cycle every 5 seconds

    return () => clearInterval(badgeInterval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setParallaxOffset(window.scrollY * 0.3);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white min-h-screen flex items-center">
      {/* Background with new garden image */}
      <div className="absolute inset-0 z-0" style={{ transform: `translateY(${parallaxOffset}px)` }}>
        {slides.map((item, index) => (
          <div
            key={`${item.keyword}-${index}`}
            className={`absolute inset-0 transition-all duration-[3000ms] ease-in-out ${index === activeIndex ? 'opacity-100 scale-110' : 'opacity-0 scale-100'}`}
          >
            <img 
              src={item.image} 
              alt={`Luxury ${item.keyword.toLowerCase()} installation by Oxshott Fencing in Surrey`} 
              className="w-full h-full object-cover"
              loading={index === 0 ? "eager" : "lazy"}
              referrerPolicy="no-referrer"
              {...(index === 0 ? { fetchPriority: "high" } : {})}
            />
          </div>
        ))}
        <div className={`absolute inset-0 bg-brand-950/50 transition-opacity duration-1500 ${activeIndex !== -1 ? 'opacity-100' : 'opacity-0'}`}></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-6xl relative">
          
          <div className="w-full lg:w-2/3">
            <p className="text-white/80 text-lg md:text-xl font-bold mb-4 animate-in fade-in slide-in-from-bottom duration-1000 delay-100 animate-pulse">Specialists in All Styles of:</p>
            <div className="w-24 h-1 bg-accent-gold mb-8 animate-in fade-in slide-in-from-bottom duration-1000 delay-200"></div>
            
            <div className="flex flex-col gap-2 md:gap-4 mb-8 animate-in fade-in slide-in-from-bottom duration-1000">
              {slides.map((item, index) => (
                <button 
                  key={`${item.keyword}-${index}`} 
                  onClick={() => onNavigate(item.targetId)}
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  className={`transition-all duration-1000 text-left hover:text-accent-gold origin-left cursor-pointer font-serif font-black tracking-tight drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]
                    ${index === activeIndex 
                      ? 'text-5xl md:text-6xl lg:text-8xl text-white opacity-100 scale-100 translate-x-0 leading-[0.9]' 
                      : 'text-4xl md:text-5xl lg:text-7xl text-white/50 opacity-50 scale-95 translate-x-8 hidden md:block hover:opacity-100 hover:scale-100 hover:translate-x-0 leading-[0.9]'
                    }`}
                  style={{ display: index === activeIndex ? 'block' : undefined }}
                >
                  {item.keyword}<span className="text-accent-gold">.</span>
                </button>
              ))}
              <div className="flex items-center gap-4 mt-4 md:ml-16">
                <span className="text-accent-gold text-4xl md:text-5xl lg:text-6xl font-serif font-black italic drop-shadow-[0_3px_3px_rgba(0,0,0,0.8)]">& More...</span>
              </div>
            </div>

            <div className="w-24 h-1 bg-accent-gold mb-6 animate-in fade-in slide-in-from-bottom duration-1000 delay-200"></div>
            <p className="text-white/80 text-lg md:text-xl font-bold mb-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
              Family Business based in Oxshott, Surrey.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 mb-16 animate-in fade-in slide-in-from-bottom duration-700 delay-500">
              <button 
                onClick={onOpenModal}
                className="bg-brand-900 hover:bg-brand-800 text-white text-xl font-black px-12 py-6 rounded-[2rem] shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-4 group hover:bg-[#0a4f42]"
              >
                Get an Estimate
                <ArrowRight size={28} className="text-[#006958] group-hover:translate-x-3 transition-transform" />
              </button>
            </div>

            {/* Value Propositions - Key for conversions */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/20 pt-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-700">
              {[
                { label: "Family Run", desc: "Personalised site admin" },
                { label: "Local KT11", desc: "Based in Oxshott" },
                { label: "Specialists", desc: "15 Yrs Fencing Experience" },
                { label: "Fully Insured", desc: "Peace of mind craft" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60">{item.label}</span>
                  <span className="text-lg font-bold text-white">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating Badge - Positioned on the right side on larger screens */}
          <div className="mt-16 lg:mt-0 lg:absolute lg:top-1/2 lg:right-10 xl:right-20 lg:-translate-y-1/2 flex justify-center w-full lg:w-auto animate-in fade-in slide-in-from-bottom duration-1000 delay-1000 z-20">
            <a 
              href="https://www.google.com/search?q=Oxshott+Fencing" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="animate-float block opacity-70 hover:opacity-100 transition-opacity duration-300"
              onMouseEnter={() => setIsBadgeHovered(true)}
              onMouseLeave={() => setIsBadgeHovered(false)}
            >
               <div className="bg-white/90 backdrop-blur-xl p-8 rounded-[3rem] shadow-2xl border border-white/40 text-center hover:bg-white transition-colors grid items-center justify-items-center relative overflow-hidden">
                  
                  {/* State 0: 5.0 Rating */}
                  <div className={`col-start-1 row-start-1 flex flex-col items-center transition-all duration-700 ${!isBadgeHovered && badgeState === 0 ? 'opacity-100 translate-y-0 z-10' : 'opacity-0 -translate-y-8 pointer-events-none z-0'}`}>
                    <div className="flex gap-1.5 text-yellow-400 mb-3 drop-shadow-sm">
                       <Star size={28} fill="currentColor" />
                       <Star size={28} fill="currentColor" />
                       <Star size={28} fill="currentColor" />
                       <Star size={28} fill="currentColor" />
                       <Star size={28} fill="currentColor" />
                    </div>
                    <p className="text-brand-950 font-serif font-black text-3xl mb-1.5 whitespace-nowrap">5.0 RATING</p>
                    <p className="text-brand-950/70 text-[10px] font-black uppercase tracking-[0.2em] italic whitespace-nowrap">COMMUNITY FAVOURITE</p>
                  </div>

                  {/* State 1: Our Work */}
                  <div className={`col-start-1 row-start-1 flex flex-col items-center transition-all duration-700 ${!isBadgeHovered && badgeState === 1 ? 'opacity-100 translate-y-0 z-10' : 'opacity-0 translate-y-8 pointer-events-none z-0'}`}>
                    <div className="mb-3 animate-pulse">
                       <Heart size={32} className="text-red-500" fill="currentColor" />
                    </div>
                    <p className="text-brand-950 font-serif font-black text-2xl mb-1.5 leading-tight whitespace-nowrap">All Images</p>
                    <p className="text-brand-950/80 text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap">on our site show</p>
                    <p className="text-brand-950 font-serif font-black text-2xl mt-1 text-[#006958] whitespace-nowrap">Our Work</p>
                  </div>

                  {/* State 2: Hover Thank You */}
                  <div className={`col-start-1 row-start-1 flex flex-col items-center transition-all duration-500 ${isBadgeHovered ? 'opacity-100 translate-y-0 z-20' : 'opacity-0 translate-y-8 pointer-events-none z-0'}`}>
                    <div className="flex gap-2 text-accent-gold mb-3 animate-pulse">
                       <Sparkles size={32} fill="currentColor" />
                       <Sparkles size={32} fill="currentColor" />
                    </div>
                    <p className="text-brand-950 font-serif font-black text-3xl mb-1.5 whitespace-nowrap">THANK YOU</p>
                    <p className="text-brand-950/70 text-[10px] font-black uppercase tracking-[0.2em] italic whitespace-nowrap">FOR YOUR SUPPORT</p>
                  </div>

               </div>
            </a>
          </div>
        </div>
      </div>
      
      {/* Thumbnail Controls */}
      <div className="absolute bottom-8 left-8 z-20 hidden md:flex gap-3 bg-black/20 backdrop-blur-md p-3 rounded-2xl border border-white/10">
        {slides.map((slide, index) => (
          <button
            key={`thumb-${index}`}
            onClick={() => setActiveIndex(index)}
            className={`w-20 h-14 rounded-xl overflow-hidden border-2 transition-all duration-300 ${index === activeIndex ? 'border-accent-gold scale-110 shadow-2xl' : 'border-white/30 opacity-60 hover:opacity-100 hover:scale-105'}`}
          >
            <img src={slide.image} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};
