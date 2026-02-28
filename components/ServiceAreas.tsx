import React from 'react';

export const ServiceAreas: React.FC = () => {
  const areas = [
    "Oxshott", "Cobham", "Esher", "Claygate", "Leatherhead", 
    "Stoke D'Abernon", "Weybridge", "Hinchley Wood", "Fetcham", "Bookham"
  ];

  return (
    <section className="py-20 bg-brand-900 text-white relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <h2 className="text-2xl md:text-4xl font-serif font-bold mb-6">
          Local Fencing Contractors in Oxshott & Surrey
        </h2>
        <p className="text-brand-100 mb-10 max-w-2xl mx-auto">
          We provide trusted fencing services across the Elmbridge and Mole Valley boroughs. 
          If you are looking for a "fencer near me" in any of these locations, get in touch.
        </p>
        
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-5xl mx-auto">
          {areas.map((area, index) => (
            <span 
              key={index}
              className="px-5 py-2.5 bg-white/10 backdrop-blur-sm rounded-full text-sm md:text-base font-medium border border-white/20 hover:bg-white/20 transition-colors cursor-default"
            >
              Fencing in {area}
            </span>
          ))}
        </div>
        
        <div className="mt-12 p-6 bg-white/5 backdrop-blur-md rounded-xl inline-block border border-white/10">
          <p className="text-white font-medium">
            Need a quote in a nearby village? Call our team on <a href="tel:01372803159" className="font-bold text-brand-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded px-1">01372 803159</a>
          </p>
        </div>
      </div>
    </section>
  );
};