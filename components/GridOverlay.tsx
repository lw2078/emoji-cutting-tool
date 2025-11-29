import React from 'react';

interface GridOverlayProps {
  imageSrc: string;
  rows: number;
  cols: number;
}

const GridOverlay: React.FC<GridOverlayProps> = ({ imageSrc, rows, cols }) => {
  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden shadow-lg bg-white border border-slate-200">
      <img
        src={imageSrc}
        alt="Original"
        className="w-full h-full object-contain block"
      />
      
      {/* CSS Grid Overlay */}
      <div 
        className="absolute inset-0 grid border-2 border-brand-500/50 pointer-events-none"
        style={{
          gridTemplateRows: `repeat(${rows}, 1fr)`,
          gridTemplateColumns: `repeat(${cols}, 1fr)`
        }}
      >
        {Array.from({ length: rows * cols }).map((_, i) => (
          <div 
            key={i} 
            className="border border-brand-500/30 backdrop-blur-[1px]"
          >
             <div className="w-full h-full flex items-center justify-center opacity-0 hover:opacity-100 bg-brand-500/20 transition-opacity">
                <span className="text-white text-xs font-bold drop-shadow-md">{i + 1}</span>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GridOverlay;