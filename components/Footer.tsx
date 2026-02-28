
import React from 'react';
import { Phone, Smartphone, Star, Lock } from 'lucide-react';

interface FooterProps {
  onNavigate: (id: string) => void;
  onAdminOpen?: () => void;
  version: string;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onAdminOpen, version }) => { 
  const LOGO_URL = "https://i.postimg.cc/CKzKcRxL/EXTRA-FENCING1.png";

  return (
    <footer className="bg-brand-950 text-slate-300 py-32 border-t border-white/10 text-sm">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-24 mb-32">
          
          {/* Brand Column */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-6 text-white mb-12 group">
              <div className="bg-transparent p-2 rounded-full flex items-center justify-center overflow-hidden h-28 w-auto shadow-logo transition-transform group-hover:rotate-6 duration-700">
                <img src={LOGO_URL} alt="Oxshott Fencing Specialists - Premium Boundary Solutions in Surrey" className="h-full w-full object-contain" width="112" height="112" loading="lazy" />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-serif font-black leading-none tracking-tight">OXSHOTT</span>
                <span className="text-[10px] uppercase tracking-[0.4em] text-accent-gold font-black mt-2">FENCING</span>
              </div>
            </div>
            <p className="mb-10 leading-relaxed font-medium text-slate-300 italic text-base">
              "We focus exclusively on fencing and gates. Mark & Kate provide premium KT11 boundary solutions."
            </p>
            <a 
               href="https://www.google.com/search?q=Oxshott+Fencing+Reviews" 
               target="_blank" 
               rel="noopener noreferrer"
               className="inline-flex items-center gap-2 bg-brand-900 hover:bg-brand-800 text-white px-5 py-2.5 rounded-full shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer group mb-8"
             >
               <div className="flex text-brand-950 group-hover:text-amber-500 transition-colors">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
               </div>
               <span className="text-[10px] font-black uppercase tracking-widest text-brand-950 transition-colors">5.0 Star Google Rated</span>
             </a>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.4em] mb-12 text-[10px]">Direct Lines</h4>
            <ul className="space-y-12">
              <li className="flex items-center gap-6 group">
                 <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-accent-gold transition-all">
                   <Phone className="text-accent-gold group-hover:text-brand-950" size={24} />
                 </div>
                 <div className="flex flex-col">
                   <span className="text-white font-serif text-3xl font-black">01372 803159</span>
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Main Office</span>
                 </div>
              </li>
              <li className="flex items-center gap-6 group">
                 <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-accent-gold transition-all">
                   <Smartphone className="text-accent-gold group-hover:text-brand-950" size={24} />
                 </div>
                 <div className="flex flex-col">
                   <span className="text-white font-serif text-3xl font-black">07305 665690</span>
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">On-Site Mobile</span>
                 </div>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.4em] mb-12 text-[10px]">Navigation</h4>
            <ul className="space-y-6">
              {['Services', 'Portfolio', 'Service Areas', 'Contact Us'].map((item) => (
                <li key={item}>
                  <button onClick={() => onNavigate(item.toLowerCase().replace(' ', '-'))} className="hover:text-accent-gold transition-colors text-left font-bold uppercase tracking-[0.2em] text-[11px] flex items-center gap-4">
                    <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* SEO Areas */}
           <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h4 className="text-white font-black uppercase tracking-[0.4em] mb-12 text-[10px]">Local Coverage</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 mb-8">
              {[
                'Oxshott KT11', 'Cobham KT11', 'Esher KT10', 
                'Weybridge KT13', 'Leatherhead KT22', 'Claygate KT10',
                'Stoke D\'Abernon', 'Downside', 'Fetcham', 'Hersham'
              ].map((item) => (
                <li key={item}>
                  <span className="font-bold text-[10px] uppercase tracking-widest text-slate-500 hover:text-white transition-colors cursor-default">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <div className="p-6 bg-brand-900/40 rounded-[2rem] border border-white/5 shadow-2xl text-center">
              <p className="text-accent-gold text-[10px] font-black uppercase tracking-[0.3em] mb-3">Pure Specialist</p>
              <p className="text-xs italic text-white/80 leading-relaxed font-light">
                Experienced Specialist Fencing Services.<br/> 100% Boundary Excellence.
              </p>
            </div>
          </div>
        </div>
        
        {/* Local Fencing Contractors */}
        <div className="border-t border-white/5 pt-12 pb-4 mb-8">
          <h4 className="text-white font-black uppercase tracking-[0.4em] mb-6 text-[10px] text-center">Local Fencing Contractors in Oxshott & Surrey</h4>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 max-w-4xl mx-auto">
            {[
              "Oxshott", "Cobham", "Esher", "Claygate", "Leatherhead", 
              "Stoke D'Abernon", "Weybridge", "Hinchley Wood", "Fetcham", "Bookham"
            ].map((area, index) => (
              <a 
                key={index}
                href="/"
                className="text-[9px] font-bold uppercase tracking-widest text-slate-500 hover:text-accent-gold transition-colors"
              >
                Fencing in {area}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 text-center md:text-left">
            <div className="flex flex-col gap-1">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">&copy; {new Date().getFullYear()} Oxshott Fencing Specialists Ltd.</p>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-30">Company Number: 12482523</p>
            </div>
            <span className="text-[10px] bg-white/5 px-4 py-2 rounded-full text-accent-gold font-mono tracking-tighter border border-white/10 uppercase">
              v2.4.6
            </span>
          </div>
          <div className="flex gap-8 md:gap-14 items-center">
            <button className="text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Privacy Policy</button>
            <button className="text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Terms of Craft</button>
            <button 
              onClick={onAdminOpen}
              className="flex items-center gap-3 text-[10px] uppercase font-black tracking-[0.4em] text-slate-300 hover:text-accent-gold transition-colors p-3 bg-white/5 rounded-xl"
            >
              <Lock size={12} className="text-accent-gold" />
              Process
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
