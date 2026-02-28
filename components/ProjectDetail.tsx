
import React, { useState } from 'react';
import { Project } from '../types';
import { CheckCircle2, Ruler, Calendar, MapPin, Hammer, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectDetailProps {
  projectId: number;
  onBack: () => void;
  projects: Project[];
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ projectId, onBack, projects }) => {
  const project = projects.find(p => p.id === projectId);
  const [currentIdx, setCurrentIdx] = useState(0);

  if (!project) return null;

  const carouselImages = [
    project.image,
    "https://images.unsplash.com/photo-1599423300746-b62507ac97f5?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&q=80&w=1200"
  ];

  const next = () => setCurrentIdx((i) => (i + 1) % carouselImages.length);
  const prev = () => setCurrentIdx((i) => (i - 1 + carouselImages.length) % carouselImages.length);

  return (
    <div className="min-h-screen pt-48 pb-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-3 text-slate-400 hover:text-brand-900 font-black uppercase tracking-widest text-xs mb-12 transition-colors group"
        >
          Back to Portfolio
        </button>

        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8">
            <div className="relative rounded-[3rem] overflow-hidden bg-slate-100 aspect-video shadow-premium group border border-slate-100">
              <img 
                src={carouselImages[currentIdx]} 
                alt={`${project.title} - ${project.location} - View ${currentIdx + 1}`}
                className="w-full h-full object-cover"
                loading={currentIdx === 0 ? "eager" : "lazy"}
                width="1200"
                height="675"
                referrerPolicy="no-referrer"
              />
              
              <button 
                onClick={prev}
                className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-white/20 backdrop-blur-md text-white rounded-full hover:bg-white/40 transition-all border border-white/20"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={next}
                className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-white/20 backdrop-blur-md text-white rounded-full hover:bg-white/40 transition-all border border-white/20"
              >
                <ChevronRight size={24} />
              </button>

              {/* Contact Overlay requested by user */}
              <div className="absolute inset-0 bg-brand-950/0 hover:bg-brand-950/40 transition-colors duration-500 flex items-end justify-center pb-24 pointer-events-none group-hover:pointer-events-auto">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center gap-4 bg-brand-950/80 backdrop-blur-md p-6 rounded-3xl border border-white/10 transform translate-y-4 group-hover:translate-y-0">
                   <p className="text-white font-serif text-xl italic">Ready to discuss your project?</p>
                   <div className="flex gap-4">
                     <a href="mailto:info@oxshottfencing.co.uk" className="bg-white text-brand-950 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-accent-gold transition-colors pointer-events-auto">
                       Email Info
                     </a>
                     <a href="mailto:mark@oxshottfencing.co.uk" className="bg-brand-800 text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-brand-700 transition-colors pointer-events-auto">
                       Email Mark
                     </a>
                   </div>
                </div>
              </div>
            </div>

            {/* Thumbnails below image */}
            <div className="flex gap-4 mt-8 overflow-x-auto pb-4">
              {carouselImages.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  className={`relative flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                    i === currentIdx ? 'border-brand-600 ring-2 ring-brand-600/20' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <span className="bg-brand-900 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg">
                  {project.category} Specialist
                </span>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-black uppercase tracking-widest">
                  <MapPin size={16} className="text-brand-500" />
                  {project.location}
                </div>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-serif font-black text-slate-900 mb-8 leading-tight uppercase tracking-tight">
                {project.title}
              </h1>
              
              <p className="text-2xl text-slate-600 leading-relaxed mb-12 font-light italic">
                {project.description}
              </p>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
                  <h3 className="font-black text-slate-900 mb-8 flex items-center gap-3 uppercase tracking-widest text-sm">
                    <Hammer className="text-brand-600" size={20} />
                    The Craft
                  </h3>
                  <ul className="space-y-5">
                    {[
                      "Bespoke construction to site dimensions",
                      "Sustainable, pressure-treated timber",
                      "Galvanized, rust-proof hardware",
                      "Fully guaranteed family workmanship"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-4">
                        <CheckCircle2 size={18} className="text-brand-500" />
                        <span className="text-slate-600 font-bold text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
                  <h3 className="font-black text-slate-900 mb-8 flex items-center gap-3 uppercase tracking-widest text-sm">
                    <Ruler className="text-brand-600" size={20} />
                    Specifications
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {project.materials.map((m, i) => (
                      <span key={i} className="px-5 py-2.5 bg-white rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-700 shadow-sm border border-slate-200">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-10">
              <div className="bg-brand-900 text-white p-10 rounded-[3rem] shadow-premium relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-800 rounded-full blur-3xl opacity-50 -mr-16 -mt-16"></div>
                
                <h3 className="text-3xl font-serif font-black mb-6 relative uppercase leading-none">Request Your <span className="text-brand-400">Site Visit</span></h3>
                <p className="text-brand-100 mb-10 relative font-medium leading-relaxed">
                  Every project in Oxshott is unique. Mark & Kate provide bespoke family estimates tailored to your boundary.
                </p>
                <div className="space-y-6 relative mb-12">
                  <div className="flex items-center gap-5 text-brand-100">
                    <div className="bg-brand-800 p-3 rounded-2xl">
                      <Calendar size={20} className="text-brand-400" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest">Professional Turnaround</span>
                  </div>
                  <div className="flex items-center gap-5 text-brand-100">
                    <div className="bg-brand-800 p-3 rounded-2xl">
                      <Hammer size={20} className="text-brand-400" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest">Expert Installation</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <a href="tel:01372803159" className="flex items-center justify-between w-full bg-white text-brand-900 py-4 px-6 rounded-2xl font-black uppercase tracking-widest shadow-lg hover:scale-[1.02] transition-all group">
                    <span>Call Office</span>
                    <span className="text-brand-600 group-hover:text-brand-900">01372 803159</span>
                  </a>
                  <a href="tel:07305665690" className="flex items-center justify-between w-full bg-brand-800 text-white py-4 px-6 rounded-2xl font-black uppercase tracking-widest shadow-lg hover:bg-brand-700 transition-all group">
                    <span>Call Mobile</span>
                    <span className="text-brand-200 group-hover:text-white">07305 665690</span>
                  </a>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <a href="mailto:info@oxshottfencing.co.uk" className="bg-brand-950/50 hover:bg-brand-950 text-white py-3 rounded-xl text-center text-[10px] font-bold uppercase tracking-widest border border-brand-700 transition-colors">
                      Email Info
                    </a>
                    <a href="mailto:mark@oxshottfencing.co.uk" className="bg-brand-950/50 hover:bg-brand-950 text-white py-3 rounded-xl text-center text-[10px] font-bold uppercase tracking-widest border border-brand-700 transition-colors">
                      Email Mark
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 text-center">
                 <p className="text-brand-600 font-black uppercase tracking-widest text-xs mb-4">Family Guarantee</p>
                 <p className="text-sm text-slate-400 leading-relaxed italic">
                   "We never outsource. Every post is set with family pride by our local Surrey team."
                 </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
