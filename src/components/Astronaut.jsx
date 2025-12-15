// src/components/Astronaut.jsx

import React from 'react';

const Astronaut = ({ name, filterColor, animationDelay, baseSize, isLeft }) => {
  // Warna disesuaikan berdasarkan isLeft (Chacha vs ChiChi)
  const helmetColor = isLeft ? '#e0e7ff' : '#fce7f3';
  const accentColor = isLeft ? '#a78bfa' : '#f9a8d4';
  const secondaryColor = isLeft ? '#7c3aed' : '#db2777';
  const lightColor = isLeft ? '#fbbf24' : '#22d3ee';
  
  // Ukuran font untuk nama
  const nameFontSize = `${baseSize * 1.25}px`;
  const nameColor = isLeft ? '#e0e7ff' : '#fce7f3'; 

  return (
    <div className="text-center">
      <div 
        className="astronaut-bounce inline-block" 
        style={{ animationDelay: `${animationDelay}s` }}
      >
        <svg 
          width="180" 
          height="180" 
          viewBox="0 0 200 200" 
          // Style object di React untuk dynamic filter
          style={{ filter: `drop-shadow(0 10px 30px ${filterColor})` }}
        >
          {/* Helmet */}
          <circle cx="100" cy="80" r="50" fill={helmetColor} opacity="0.9"/>
          <circle cx="100" cy="80" r="45" fill={isLeft ? '#4338ca' : '#db2777'} opacity="0.1"/>
          {/* Antenna dan Lampu */}
          <line x1="100" y1="30" x2="100" y2="15" stroke={lightColor} strokeWidth="3"/>
          <circle cx="100" cy="12" r="5" fill={lightColor}/>
          {/* Face */}
          <circle cx="90" cy="75" r="6" fill="#1e293b"/>
          <circle cx="110" cy="75" r="6" fill="#1e293b"/>
          
          {/* Kilauan Mata (hanya untuk ChiChi) */}
          {!isLeft && (
            <>
              <circle cx="88" cy="73" r="2" fill="#ffffff"/>
              <circle cx="108" cy="73" r="2" fill="#ffffff"/>
            </>
          )}
          {/* Mulut */}
          <path d="M 85 90 Q 100 100 115 90" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round"/>
          
          {/* Body */}
          <ellipse cx="100" cy="140" rx="35" ry="45" fill={accentColor}/>
          <rect x="75" y="115" width="50" height="20" fill={secondaryColor} rx="5"/>
          {/* Lengan, Kaki, dll. (Pastikan semua detail SVG lainnya dari HTML aslimu sudah dikonversi) */}
          
        </svg>
      </div>
      <div 
        className="mt-2 text-white font-bold" 
        style={{ color: nameColor, fontSize: nameFontSize }}
      >
        {name}
      </div>
    </div>
  );
};

export default Astronaut;