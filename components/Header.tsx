
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Smartphone, ArrowLeft, Mail, RefreshCw, ClipboardList } from 'lucide-react';
import { AnimatePresence, motion, useCycle } from 'framer-motion';


interface HeaderProps {
  onOpenModal: () => void;
  onNavigate: (id: string) => void;
  isSubPage?: boolean;
  onBackHome?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenModal, onNavigate, isSubPage, onBackHome }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isBusinessCardOpen, setIsBusinessCardOpen] = useState(false);
  const [isBusinessCardFlipped, setIsBusinessCardFlipped] = useState(false);
  const [textControls, cycleTextControls] = useCycle('initial', 'animate');

  const [isShimmering, setIsShimmering] = useState(false);

  const textVariants = {
    initial: { color: '#000000', y: 0 }, // Black
    animate: (i: number) => ({
      color: '#FFFFFF', // White
      y: [0, -6, 0], // Little jump
      transition: {
        delay: i * 0.05,
        duration: 0.4,
        ease: 'easeInOut',
        repeat: 1,
        repeatType: 'reverse' as const,
        repeatDelay: 0.5,
      },
    }),
  };

  useEffect(() => {
    if (isScrolled) {
      cycleTextControls();
    } else {
      cycleTextControls();
    }
  }, [isScrolled, cycleTextControls]);

  useEffect(() => {
    const handleInteract = () => {
      cycleTextControls();
    };
    window.addEventListener('click', handleInteract);
    return () => window.removeEventListener('click', handleInteract);
  }, [cycleTextControls]);
  
  // Anti-bot obfuscation for phone numbers - assembled at runtime
  const officeParts = ["01372", "803159"];
  const mobileParts = ["07305", "665690"];
  const officeDisplay = officeParts.join(' ');
  const mobileDisplay = mobileParts.join(' ');
  const officeTel = `tel:${officeParts.join('')}`;
  const mobileTel = `tel:${mobileParts.join('')}`;

  const LOGO_URL = "https://i.postimg.cc/CKzKcRxL/EXTRA-FENCING1.png";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  const navLinks = [
    { name: 'Services', id: 'services' },
    { name: 'Portfolio', id: 'gallery' },
    { name: 'The Team', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <header className="fixed w-full z-50 flex flex-col transition-all duration-500">
      <div 
        className={`w-full transition-all duration-500 bg-white/50 backdrop-blur-md border-b border-gray-200/80 ${
          isScrolled ? 'py-2 shadow-lg' : 'py-2 md:py-3'
        }`}
      >
        <div className="w-full px-4 md:px-12 flex items-center justify-between">
          
          {/* Left: Logo & Title */}
          <div className="flex items-center gap-3 md:gap-4 cursor-pointer group" onClick={() => isSubPage ? onBackHome?.() : window.scrollTo({ top: 0, behavior: 'smooth' })}>
            {isSubPage && (
              <button onClick={(e) => { e.stopPropagation(); onBackHome?.(); }} className="mr-2 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all">
                <ArrowLeft size={20} />
              </button>
            )}
            
            <div className="flex items-center gap-3 md:gap-4">
              <motion.h1
                onHoverStart={() => setIsShimmering(true)}
                onHoverEnd={() => setIsShimmering(false)}
                className={`hidden md:flex text-2xl md:text-3xl lg:text-4xl font-serif font-black uppercase tracking-[0.15em] drop-shadow-[0_3px_3px_rgba(0,0,0,0.8)] leading-none whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-white to-white ${isShimmering ? 'animate-shimmer' : ''}`}
              >
                {'OXSHOTT'.split('').map((char, i) => (
                  <motion.span 
                    key={i} 
                    variants={textVariants} 
                    animate={textControls} 
                    custom={i}
                    whileHover={{ y: [0, -4, 0], x: [0, -2, 2, -2, 2, 0], color: '#006958', transition: { duration: 0.4 } }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.h1>
              <div className="relative cursor-pointer" onClick={(e) => { e.stopPropagation(); setIsBusinessCardOpen(true); setIsBusinessCardFlipped(false); }}>
                <motion.div 
                  whileHover={{ scale: 1.08, rotate: -2.5 }}
                  transition={{ type: "spring", stiffness: 350, damping: 15 }}
                  className={`h-16 w-28 md:h-20 md:w-auto lg:h-24 rounded-xl overflow-hidden flex items-center justify-center shadow-md md:shadow-none ${isShimmering ? 'border-2 border-white' : (isScrolled ? 'border-2 border-white' : 'border border-white/10 md:border-none')}`}>
                  <img src={LOGO_URL} alt="Oxshott Fencing Specialists Logo" className="h-full w-full object-fill md:object-contain" width="112" height="112" />
                </motion.div>
              </div>
              <motion.h1
                onHoverStart={() => setIsShimmering(true)}
                onHoverEnd={() => setIsShimmering(false)}
                className={`hidden md:flex text-2xl md:text-3xl lg:text-4xl font-serif font-black uppercase tracking-[0.15em] drop-shadow-[0_3px_3px_rgba(0,0,0,0.8)] leading-none whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-white to-white ${isShimmering ? 'animate-shimmer' : ''}`}
              >
                {'FENCING'.split('').map((char, i) => (
                  <motion.span 
                    key={i} 
                    variants={textVariants} 
                    animate={textControls} 
                    custom={i}
                    whileHover={{ y: [0, -4, 0], x: [0, -2, 2, -2, 2, 0], color: '#006958', transition: { duration: 0.4 } }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.h1>
            </div>
          </div>



          {/* Right: Actions */}
            <div className="flex items-center gap-2 md:gap-4">
            <a
              href="mailto:info@oxshottfencing.co.uk?bcc=webmaster@oxshottfencing.co.uk"
              className="group/btn flex bg-[#006958] hover:bg-opacity-80 text-white p-2.5 md:p-3 rounded-lg font-bold text-xs uppercase tracking-widest transition-all items-center justify-center border border-white/10 hover:-translate-y-1"
              aria-label="Email Us"
              title="Email Us"
            >
              <Mail size={20} className="transition-all duration-300 group-hover/btn:scale-110 group-hover/btn:-rotate-12 group-hover/btn:text-sky-300" />
            </a>
            
            <div className="relative group/dropdown">
              <button className="group/btn flex bg-[#006958] hover:bg-opacity-80 text-white p-2.5 md:p-3 rounded-lg font-bold text-xs uppercase tracking-widest transition-all items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1" aria-label="Call Us" title="Call Us">
                <Phone size={20} className="transition-all duration-300 group-hover/btn:scale-110 group-hover/btn:rotate-12 group-hover/btn:text-green-300" />
              </button>
              <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-300 flex flex-col overflow-hidden">
                <a href={officeTel} className="px-4 py-3 text-sm font-bold text-brand-950 hover:bg-slate-50 border-b border-slate-100 flex flex-col">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Office</span>
                  {officeDisplay}
                </a>
                <a href={mobileTel} className="px-4 py-3 text-sm font-bold text-brand-950 hover:bg-slate-50 flex flex-col">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Mobile</span>
                  {mobileDisplay}
                </a>
              </div>
            </div>

            <button
              onClick={onOpenModal}
              className="group/quote hidden md:flex bg-[#006958] hover:bg-opacity-80 text-white p-2.5 md:p-3 rounded-lg font-bold text-xs uppercase tracking-widest transition-all items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1 border border-white/10"
              aria-label="Get a Quote"
              title="Get a Quote"
            >
              <ClipboardList size={20} className="transition-all duration-300 group-hover/quote:scale-110 group-hover/quote:-rotate-6 group-hover/quote:text-accent-gold" />
            </button>

            <button 
              className={`group/menu p-2.5 rounded-lg bg-[#006958] hover:bg-[#006958]/90 text-white border border-white/20 transition-all hover:-translate-y-1 shadow-lg`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
              title="Menu"
            >
              {isMobileMenuOpen ? <X size={20} className="transition-colors" /> : <Menu size={20} className="transition-colors" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile/Full Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[60] flex flex-col p-8 md:p-16 text-center overflow-y-auto transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isMobileMenuOpen 
            ? 'opacity-100 pointer-events-auto bg-[#006958]/98 backdrop-blur-3xl' 
            : 'opacity-0 pointer-events-none bg-[#006958]/0 backdrop-blur-none'
        }`}
      >
        <div className={`flex justify-between items-center mb-8 relative shrink-0 transition-all duration-700 delay-100 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}>
         <div className="flex items-center gap-4 mx-auto">
            <div className="h-24 w-auto md:h-32 rounded-xl overflow-hidden flex items-center justify-center bg-white/10 backdrop-blur-sm p-2">
              <img src={LOGO_URL} alt="Oxshott Fencing Specialists Logo" className="h-full w-full object-contain" width="128" height="128" />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-serif text-3xl md:text-5xl font-black uppercase tracking-[0.15em] text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)] leading-none">OXSHOTT</span>
              <span className="font-serif text-3xl md:text-5xl font-black uppercase tracking-[0.15em] text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)] leading-none">FENCING</span>
            </div>
         </div>
         <button onClick={() => setIsMobileMenuOpen(false)} className="absolute right-0 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-4 bg-white/10 rounded-full hover:bg-white/20 transition-all hover:rotate-90">
           <X size={28} />
         </button>
       </div>
       
       <nav className="flex flex-col gap-6 md:gap-8 items-center justify-center flex-grow shrink-0 py-4">
          {navLinks.map((link, index) => (
            <button
              key={link.name}
              onClick={() => { onNavigate(link.id); setIsMobileMenuOpen(false); }}
              className={`text-3xl md:text-5xl font-serif font-black text-white hover:text-accent-gold transition-all duration-200 transform hover:scale-110 hover:tracking-widest drop-shadow-sm ${
                isMobileMenuOpen ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-12 opacity-0 blur-sm'
              }`}
              style={{ transitionDelay: `${isMobileMenuOpen ? 150 + index * 100 : 0}ms` }}
            >
              {link.name}
            </button>
          ))}
       </nav>

       <div className={`mt-auto pt-8 border-t border-white/20 space-y-8 shrink-0 transition-all duration-700 delay-500 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col items-center group transition-all duration-300 hover:scale-105">
              <span className="text-xs font-black uppercase tracking-widest block mb-2 text-accent-gold group-hover:text-white transition-colors">Office</span>
              <a href={officeTel} className="text-3xl font-serif font-black text-white group-hover:text-accent-gold transition-all hover:animate-pulse drop-shadow-sm">{officeDisplay}</a>
            </div>
            <div className="flex flex-col items-center group transition-all duration-300 hover:scale-105">
              <span className="text-xs font-black uppercase tracking-widest block mb-2 text-accent-gold group-hover:text-white transition-colors">Mobile</span>
              <a href={mobileTel} className="text-3xl font-serif font-black text-white group-hover:text-accent-gold transition-all hover:animate-pulse drop-shadow-sm">{mobileDisplay}</a>
            </div>
          </div>
          <button onClick={() => { setIsMobileMenuOpen(false); onOpenModal(); }} className="w-full bg-white text-[#006958] py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm hover:bg-accent-gold hover:text-[#006958] transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
            Request an Estimate
          </button>
       </div>
      </div>

      {/* Business Card Modal */}
      <AnimatePresence>
        {isBusinessCardOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsBusinessCardOpen(false)}
            ></motion.div>
            
            <motion.div 
              initial={{ scale: 0.2, opacity: 0, x: -100, y: -200, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, x: 0, y: 0, rotate: 0 }}
              exit={{ scale: 0.2, opacity: 0, x: -100, y: -200, rotate: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300, mass: 0.8 }}
              className="relative w-[90vw] max-w-md aspect-[1.586/1] [perspective:1000px] z-10"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsBusinessCardOpen(false)}
                className="absolute -top-12 right-0 text-white hover:text-accent-gold transition-colors z-20"
              >
                <X size={32} />
              </button>

              {/* Flip Button */}
              <button 
                onClick={() => setIsBusinessCardFlipped(!isBusinessCardFlipped)}
                className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full backdrop-blur-md transition-all z-20 font-bold tracking-widest uppercase text-sm whitespace-nowrap"
              >
                <RefreshCw size={18} className={`transition-transform duration-500 ${isBusinessCardFlipped ? 'rotate-180' : ''}`} />
                Turn Over
              </button>

              {/* Card Inner */}
              <div 
                className={`w-full h-full transition-transform duration-700 [transform-style:preserve-3d] cursor-pointer shadow-2xl rounded-2xl ${isBusinessCardFlipped ? '[transform:rotateY(180deg)]' : ''}`}
                onClick={() => setIsBusinessCardFlipped(!isBusinessCardFlipped)}
              >
                {/* Front Side */}
                <div className="absolute inset-0 [backface-visibility:hidden] bg-[#006958] rounded-2xl flex items-center justify-center p-0 overflow-hidden border-4 border-white/10">
                  <img src={LOGO_URL} alt="Oxshott Fencing Logo" className="w-full h-full object-cover" />
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-white rounded-2xl flex flex-col items-center justify-center p-4 sm:p-8 border-4 border-[#006958]">
                  <h2 className="text-[#006958] font-black uppercase tracking-widest text-xl sm:text-2xl text-center mb-4 sm:mb-8">Contact Us</h2>
                  
                  <div className="flex flex-col gap-3 sm:gap-6 w-full max-w-xs">
                    <a href={officeTel} className="flex items-center gap-4 group" onClick={(e) => e.stopPropagation()}>
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#006958]/10 flex items-center justify-center text-[#006958] group-hover:bg-[#006958] group-hover:text-white transition-colors shrink-0">
                        <Phone size={18} className="sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Office</p>
                        <p className="text-sm sm:text-lg font-bold text-[#006958]">{officeDisplay}</p>
                      </div>
                    </a>

                    <a href={mobileTel} className="flex items-center gap-4 group" onClick={(e) => e.stopPropagation()}>
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#006958]/10 flex items-center justify-center text-[#006958] group-hover:bg-[#006958] group-hover:text-white transition-colors shrink-0">
                        <Smartphone size={18} className="sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Mobile</p>
                        <p className="text-sm sm:text-lg font-bold text-[#006958]">{mobileDisplay}</p>
                      </div>
                    </a>

                    <a href="mailto:info@oxshottfencing.co.uk" className="flex items-center gap-4 group" onClick={(e) => e.stopPropagation()}>
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#006958]/10 flex items-center justify-center text-[#006958] group-hover:bg-[#006958] group-hover:text-white transition-colors shrink-0">
                        <Mail size={18} className="sm:w-5 sm:h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Email</p>
                        <p className="text-xs sm:text-sm font-bold text-[#006958] truncate">info@oxshottfencing.co.uk</p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      </header>
  );
};
