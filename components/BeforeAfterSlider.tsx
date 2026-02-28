
import React, { useState, useRef } from 'react';

interface BeforeAfterSliderProps {
  before: string;
  after: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ before, after }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full select-none cursor-col-resize overflow-hidden"
      onMouseMove={(e) => e.buttons === 1 && handleMove(e)}
      onMouseDown={handleMove}
      onTouchMove={handleMove}
    >
      {/* After Image (Full background) */}
      <img 
        src={after} 
        alt="After professional fencing installation by Oxshott Fencing" 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
        loading="lazy"
      />

      {/* Before Image (Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
        style={{ width: `${sliderPos}%` }}
      >
        <img 
          src={before} 
          alt="Before fencing installation - old boundary" 
          className="absolute inset-0 w-full h-full object-cover" 
          style={{ width: `${100 / (sliderPos / 100)}%` }} 
          loading="lazy"
        />
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-widest">
          Before
        </div>
      </div>

      <div className="absolute top-4 right-4 bg-brand-600 px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-widest pointer-events-none">
        After
      </div>

      {/* Slider Line */}
      <div 
        className="absolute inset-y-0 w-1 bg-white shadow-lg pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-2xl flex items-center justify-center border-4 border-brand-600">
          <div className="flex gap-0.5">
            <div className="w-1 h-3 bg-brand-600 rounded-full"></div>
            <div className="w-1 h-3 bg-brand-600 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
