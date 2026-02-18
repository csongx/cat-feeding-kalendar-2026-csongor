import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="flex flex-col items-center justify-center pt-8 pb-4 px-4">
      <div className="w-32 h-32 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden border-4 border-cat-300 mb-4">
        {/* Using the requested filename. If it fails, fallback to a cat emoji */}
        <img 
          src="macskak.png" 
          alt="Macskak Logo" 
          className="w-full h-full object-cover"
          onError={(e) => {
            const img = e.target as HTMLImageElement;
            const parent = img.parentElement;
            
            // Capture parent before modifying it, as modifying innerText removes the img from DOM,
            // making img.parentElement null in subsequent calls.
            if (parent) {
              img.style.display = 'none';
              parent.innerText = '🐱';
              parent.style.fontSize = '4rem';
            }
          }}
        />
      </div>
      <h1 className="text-2xl font-bold text-cat-800 tracking-tight">Cat Feeding 2026</h1>
      <p className="text-cat-600 text-sm mt-1">July 25 — August 05</p>
    </header>
  );
};