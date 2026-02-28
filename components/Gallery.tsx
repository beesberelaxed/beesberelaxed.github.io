
import React, { useState, useMemo } from 'react';
import { Eye, ArrowRight, MapPin } from 'lucide-react';
import { ImageModal } from './ImageModal';
import { Project } from '../types';

interface GalleryProps {
  onProjectClick: (id: number) => void;
  projects: Project[];
}

export const Gallery: React.FC<GalleryProps> = ({ onProjectClick, projects }) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [zoomedImage, setZoomedImage] = useState<{ url: string; alt: string } | null>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleFilterChange = (cat: string) => {
    if (cat === activeFilter) return;
    setIsLoading(true);
    setActiveFilter(cat);
    // Simulate network/filtering delay
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  const filteredProjects = useMemo(() => {
    const visibleProjects = projects.filter(p => p.isVisible !== false);
    if (activeFilter === 'All') return visibleProjects;
    return visibleProjects.filter(p => p.category === activeFilter);
  }, [activeFilter, projects]);

  const categories = ['All', 'Fencing', 'Repair'];

  return (
    <section className="py-32 bg-white" id="gallery">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="text-brand-600 font-black tracking-widest uppercase text-[11px] mb-4 block">Craftsmanship Portfolio</span>
            <h2 className="text-4xl md:text-7xl font-serif font-black text-slate-900 mb-6 leading-tight uppercase tracking-tighter">
              Bespoke <span className="text-brand-600 italic">KT11</span> Works
            </h2>
            <p className="text-xl text-slate-500 font-light italic leading-relaxed">
              "We focus 100% on the craft of the perfect boundary. View our high-end fencing installations across Oxshott, Cobham, and Esher."
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleFilterChange(cat)}
                className={`px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border ${
                  activeFilter === cat 
                    ? 'bg-brand-900 text-white border-brand-900 shadow-xl' 
                    : 'bg-slate-50 text-slate-400 border-slate-100 hover:border-brand-900 hover:text-brand-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="text-center mb-12">
          <button 
            onClick={() => setIsGalleryOpen(!isGalleryOpen)}
            className="bg-brand-900 text-white font-black py-4 px-12 rounded-full shadow-lg hover:bg-brand-800 transition-all transform hover:-translate-y-1"
          >
            {isGalleryOpen ? 'Hide' : 'Show'} Our Work
          </button>
        </div>

        {isGalleryOpen && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 animate-in fade-in duration-500">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={`skeleton-${i}`} className="bg-white rounded-[3.5rem] overflow-hidden border border-slate-50 shadow-sm animate-pulse flex flex-col h-[480px]">
                <div className="h-64 bg-slate-200 w-full shrink-0"></div>
                <div className="p-10 flex-grow flex flex-col">
                  <div className="h-3 bg-slate-200 rounded-full w-24 mb-6"></div>
                  <div className="h-6 bg-slate-200 rounded-full w-3/4 mb-4"></div>
                  <div className="h-4 bg-slate-200 rounded-full w-full mb-2"></div>
                  <div className="h-4 bg-slate-200 rounded-full w-5/6 mb-8"></div>
                  <div className="mt-auto pt-8 border-t border-slate-100 flex justify-between items-center">
                    <div className="flex gap-2">
                      <div className="h-6 bg-slate-200 rounded-lg w-16"></div>
                    </div>
                    <div className="h-4 bg-slate-200 rounded-full w-16"></div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            filteredProjects.map((project) => (
              <div 
                key={project.id} 
                className="group flex flex-col bg-white rounded-[3.5rem] overflow-hidden border border-slate-50 shadow-sm hover:shadow-premium transition-all duration-700 hover:-translate-y-2"
              >
              <div className="relative aspect-[5/4] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={`${project.title} installation in ${project.location} by Oxshott Fencing`}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  loading="lazy"
                  width="600"
                  height="480"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute top-6 left-6 flex gap-2">
                  <span className="px-5 py-2 bg-brand-900/90 backdrop-blur-md rounded-xl text-[10px] font-black uppercase tracking-widest text-white border border-white/10 shadow-xl">
                    {project.category}
                  </span>
                </div>

                <div 
                  className="absolute inset-0 bg-brand-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center cursor-pointer"
                  onClick={() => setZoomedImage({ url: project.image, alt: project.title })}
                >
                  <div className="bg-white p-6 rounded-full text-brand-900 shadow-2xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-500">
                    <Eye size={28} />
                  </div>
                </div>
              </div>

              <div className="p-10 flex-grow flex flex-col">
                <div className="flex items-center gap-2 text-[10px] font-black text-brand-600 uppercase tracking-widest mb-4">
                  {/* Fixed: Added missing MapPin icon import */}
                  <MapPin size={12} />
                  {project.location}
                </div>
                <h3 className="text-2xl font-black text-brand-950 mb-4 uppercase tracking-tighter leading-none">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-8 font-medium leading-relaxed italic">
                  "{project.description}"
                </p>
                <div className="mt-auto pt-8 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {project.materials.slice(0, 1).map((m, i) => (
                      <span key={i} className="text-[9px] font-black uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg text-slate-400 border border-slate-100">
                        {m}
                      </span>
                    ))}
                  </div>
                  <button 
                    onClick={() => onProjectClick(project.id)}
                    className="text-brand-900 font-black text-[11px] uppercase tracking-widest flex items-center gap-2 group/btn"
                  >
                    Details
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          )))}
          </div>
        )}
      </div>
      {zoomedImage && (
        <ImageModal 
          imageUrl={zoomedImage.url} 
          altText={zoomedImage.alt} 
          onClose={() => setZoomedImage(null)} 
        />
      )}
    </section>
  );
};
