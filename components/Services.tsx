
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Fence, Shield, Ruler, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

interface ServiceData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  icon: React.ReactNode;
  features: string[];
}

const ServiceSectionItem: React.FC<{ service: ServiceData; index: number }> = ({ service, index }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % service.images.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isHovered, service.images.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div 
      id={service.id}
      className={`flex flex-col lg:flex-row gap-16 items-center scroll-mt-32 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
    >
      
      {/* Image Side */}
      <div className="w-full lg:w-1/2">
        <div 
          className="relative rounded-[3.5rem] overflow-hidden shadow-2xl group aspect-[4/3] border-4 border-white cursor-crosshair"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onMouseMove={handleMouseMove}
        >
          <AnimatePresence initial={false}>
            {service.images.map((img, imgIndex) => (
              imgIndex === activeImageIndex && (
                <motion.div
                  key={imgIndex}
                  className="absolute inset-0 z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                >
                  <img 
                    src={img} 
                    alt={`${service.title} - ${service.description}`} 
                    className="w-full h-full object-cover transition-transform duration-200"
                    style={{
                      transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
                      transform: isHovered ? 'scale(2)' : 'scale(1)'
                    }}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              )
            ))}
          </AnimatePresence>
          
          <div className={`absolute inset-0 bg-brand-950/20 transition-colors duration-700 pointer-events-none ${isHovered ? 'opacity-0' : 'opacity-100'}`}></div>
          
          {/* Floating Icon Badge */}
          <div className={`absolute bottom-8 ${index % 2 === 1 ? 'right-8' : 'left-8'} bg-white p-6 rounded-[2rem] shadow-xl text-[#006958] animate-in zoom-in duration-700 delay-300 z-20 pointer-events-none transition-opacity ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
            {service.icon}
          </div>
        </div>
        
        {/* Thumbnails - Moved outside for better interaction */}
        <div className="flex gap-3 mt-6 justify-center">
          {service.images.map((_, dotIndex) => (
            <button
              key={dotIndex}
              onClick={() => setActiveImageIndex(dotIndex)}
              className={`w-16 h-12 rounded-xl overflow-hidden border-2 transition-all duration-300 ${dotIndex === activeImageIndex ? 'border-accent-gold scale-110 shadow-lg ring-2 ring-accent-gold/20' : 'border-slate-200 opacity-60 hover:opacity-100 hover:scale-105'}`}
            >
              <img src={service.images[dotIndex]} className="w-full h-full object-cover" alt={`Thumbnail for ${service.title} service image ${dotIndex + 1}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Content Side */}
      <div className="w-full lg:w-1/2 space-y-8">
        <div className="flex items-center gap-4">
          <span className="h-px w-12 bg-[#006958]"></span>
          <span className="text-[#006958] font-black tracking-[0.4em] uppercase text-xs">{service.subtitle}</span>
        </div>
        
        <h3 className="text-5xl md:text-6xl font-serif font-black text-brand-950 uppercase tracking-tighter">
          {service.title}
        </h3>
        
        <p className="text-slate-600 text-lg leading-relaxed font-medium">
          {service.description}
        </p>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 pt-4">
          {service.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3 group/item">
              <CheckCircle2 size={18} className="text-[#006958] shrink-0 group-hover/item:scale-110 transition-transform" />
              <span className="text-sm font-bold text-slate-700 uppercase tracking-wide">{feature}</span>
            </div>
          ))}
        </div>

        <div className="pt-8">
          <button 
            onClick={() => {
              setActiveImageIndex((prev) => (prev + 1) % service.images.length);
            }}
            className="group flex items-center gap-3 text-[#006958] font-black uppercase tracking-widest text-xs hover:text-brand-950 transition-colors"
          >
            View {service.title} Portfolio
            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>

    </div>
  );
};

export const Services: React.FC = () => {
  const serviceSections: ServiceData[] = [
    {
      id: "fencing",
      title: "Fencing",
      subtitle: "Premium Boundary Solutions",
      description: "From contemporary cedar slats to robust acoustic closeboard, we build fences that endure Surrey's climate while enhancing your property's aesthetic. Our fencing solutions are bespoke, secure, and crafted with precision.",
      images: [
        "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/Composite-4.jpg",
        "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/Double-slatted-Fetcham-1-rotated.jpg",
        "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/JJ-6-rotated.jpg"
      ],
      icon: <Fence className="w-8 h-8" />,
      features: [
        "Premium Western Red Cedar",
        "Heavy-Duty Closeboard",
        "Acoustic Noise Reduction",
        "Decorative Trellis Toppers",
        "Concrete & Timber Posts",
        "Storm Damage Repairs"
      ]
    },
    {
      id: "gates",
      title: "Gates",
      subtitle: "Secure & Stylish Entry",
      description: "Make a grand entrance with our bespoke gate installations. Whether you need automated driveway gates for security or a charming side gate for garden access, we design and install systems that blend perfectly with your home.",
      images: [
        "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/LB-TG-Gate-rotated.jpg",
        "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/Picket-Gate-1-2.jpg",
        "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/Gate-1-scaled.jpg"
      ],
      icon: <Shield className="w-8 h-8" />,
      features: [
        "Automated Driveway Gates",
        "Hardwood & Softwood Options",
        "Secure Side Gates",
        "Metal & Composite Designs",
        "Access Control Integration",
        "Restoration & Maintenance"
      ]
    },
    {
      id: "decking",
      title: "Decking",
      subtitle: "Outdoor Living Spaces",
      description: "Extend your living space into the garden with our high-quality decking solutions. We create beautiful, functional platforms using durable hardwoods and modern composites, perfect for entertaining or relaxing.",
      images: [
        "https://images.weserv.nl/?url=oxshottfencing.co.uk/wp-content/uploads/2022/01/IMG_3570-scaled.jpg",
        "https://images.weserv.nl/?url=oxshottfencing.co.uk/wp-content/uploads/2023/04/IMG_4761-scaled.jpg",
        "https://images.weserv.nl/?url=oxshottfencing.co.uk/wp-content/uploads/2023/03/yghmj-rotated.jpg"
      ],
      icon: <Ruler className="w-8 h-8" />,
      features: [
        "Ipe & Balau Hardwoods",
        "Low-Maintenance Composite",
        "Multi-Level Platforms",
        "Integrated Lighting",
        "Balustrades & Steps",
        "Custom Pergolas"
      ]
    }
  ];

  return (
    <section className="py-32 bg-[#faf9f6] relative overflow-hidden" id="services">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-24">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-[#006958]"></span>
              <span className="text-[#006958] font-black tracking-[0.5em] uppercase text-[10px]">Our Expertise</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif font-black text-brand-950 mb-8 leading-none tracking-tighter uppercase">
              Mastering the <span className="text-[#006958]">Craft.</span>
            </h2>
            <p className="text-2xl text-slate-500 font-light italic leading-snug">
              "We focus 100% on the craft of the perfect boundary, ensuring professional results for every home."
            </p>
          </div>
          <div className="bg-brand-900 text-white p-8 rounded-[2.5rem] shadow-premium flex items-center gap-6 max-w-sm">
             <div className="bg-[#006958] p-4 rounded-full shadow-glow animate-pulse">
                <Sparkles size={24} />
             </div>
             <p className="text-sm font-bold italic opacity-90 leading-relaxed">
               Local family team Mark & Kate. We provide a personally supervised site.
             </p>
          </div>
        </div>

        {/* Service Sections */}
        <div className="space-y-32">
          {serviceSections.map((service, index) => (
            <ServiceSectionItem key={service.id} service={service} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};
