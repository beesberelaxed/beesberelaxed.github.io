import React from 'react';

export const SecondHero: React.FC = () => {
  return (
    <section className="relative py-32 md:py-48 text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.weserv.nl/?url=oxshottfencing.co.uk/wp-content/uploads/2023/03/yghmj-rotated.jpg" 
          alt="Oxshott Fencing Quality" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>
      
      <div className="relative container mx-auto px-4 text-center z-10">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-4">Our Commitment to Quality</h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto">We use only the finest materials and expert craftsmanship to ensure your fence is built to last.</p>
      </div>
    </section>
  );
};
