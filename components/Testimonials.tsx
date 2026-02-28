
import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import { Review } from '../types';

interface TestimonialsProps {
  reviews: Review[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ reviews }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // Simulate loading for better UX
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading || reviews.length === 0) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 8000); // 8 seconds between slides

    return () => clearInterval(interval);
  }, [isLoading, reviews.length]);

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden" id="testimonials">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-24">
          <span className="text-brand-600 font-black tracking-[0.4em] uppercase text-xs mb-6 block">Our Community Voice</span>
          <h2 className="text-5xl md:text-7xl font-serif font-black text-slate-900 mb-8">
            Highly <span className="text-brand-600">Valued</span> Clients
          </h2>
          <p className="text-slate-600 font-medium text-lg">Rated 5 Stars by homeowners in Oxshott & Cobham</p>
        </div>

        {isLoading ? (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-12 md:p-20 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col items-center text-center animate-pulse">
              <div className="flex gap-1.5 mb-8">
                {[1, 2, 3, 4, 5].map((s) => (
                  <div key={s} className="w-6 h-6 bg-slate-200 rounded-full" />
                ))}
              </div>
              <div className="h-6 bg-slate-200 rounded-full w-full mb-4" />
              <div className="h-6 bg-slate-200 rounded-full w-5/6 mb-4" />
              <div className="h-6 bg-slate-200 rounded-full w-4/6 mb-12" />
              <div className="mt-auto pt-8 border-t border-slate-50 w-full flex flex-col items-center">
                <div className="h-8 bg-slate-200 rounded-full w-1/3 mb-3" />
                <div className="h-4 bg-slate-200 rounded-full w-1/4" />
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto relative min-h-[400px]">
            {reviews.map((review, index) => (
              <div 
                key={review.id} 
                className={`absolute inset-0 w-full bg-white p-12 md:p-20 rounded-[3rem] shadow-premium border border-slate-100 flex flex-col items-center text-center transition-all duration-1000 ease-in-out ${
                  index === activeIndex 
                    ? 'opacity-100 translate-y-0 pointer-events-auto z-10' 
                    : 'opacity-0 translate-y-8 pointer-events-none z-0'
                }`}
              >
                <div className="flex gap-1.5 mb-8 text-brand-500">
                  {[...Array(review.stars)].map((_, i) => <Star key={i} size={28} fill="currentColor" />)}
                </div>
                
                <div className="relative mb-12 max-w-3xl">
                  <Quote size={60} className="text-brand-50 absolute -top-8 -left-8 md:-left-12 -z-10" />
                  <p className="text-slate-700 italic text-2xl md:text-3xl leading-relaxed font-light relative">"{review.text}"</p>
                </div>

                <div className="mt-auto pt-8 border-t border-slate-50 w-full">
                  <p className="font-black text-slate-900 text-2xl tracking-tight uppercase">{review.name}</p>
                  <p className="text-sm font-black text-brand-600 uppercase tracking-widest mt-2">{review.location}</p>
                </div>
              </div>
            ))}
            
            {/* Dots Indicator */}
            <div className="absolute -bottom-16 left-0 right-0 flex justify-center gap-3">
              {reviews.map((_, index) => (
                <button
                  key={`dot-${index}`}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-500 ${
                    index === activeIndex ? 'bg-brand-600 scale-125' : 'bg-slate-300 hover:bg-brand-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        )}

        <div className="mt-20 flex justify-center">
          <a 
            href="https://www.google.com/search?q=Oxshott+Fencing+Reviews" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-6 bg-white px-10 py-6 rounded-[2.5rem] shadow-premium hover:shadow-glow transition-all border border-slate-100 group transform hover:-translate-y-1"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google Business Reviews for Oxshott Fencing" className="w-10 h-10" width="40" height="40" loading="lazy" />
            <div className="flex flex-col items-start">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Verify our record on</span>
              <span className="font-serif font-black text-slate-900 text-2xl group-hover:text-brand-600 transition-colors">Google Business</span>
            </div>
            <div className="flex gap-1 text-amber-400 ml-6 hidden md:flex">
              <Star size={20} fill="currentColor" />
              <Star size={20} fill="currentColor" />
              <Star size={20} fill="currentColor" />
              <Star size={20} fill="currentColor" />
              <Star size={20} fill="currentColor" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
