import React, { useState } from 'react';
import { Language } from '../types';

interface Props {
  onSelect: (lang: Language) => void;
}

const LanguageSelector: React.FC<Props> = ({ onSelect }) => {
  const [isDancing, setIsDancing] = useState(false);
  const treeUrl = "https://i.pinimg.com/736x/b2/8e/71/b28e71f4f9479040daa8fb5b0a5221d2.jpg";
  
  // Create a denser symmetrical grid for the background trees
  const treePositions = [
      // Corners
      { top: '5%', left: '5%' },
      { top: '5%', right: '5%' },
      { bottom: '5%', left: '5%' },
      { bottom: '5%', right: '5%' },
      
      // Top row inners
      { top: '15%', left: '30%' },
      { top: '15%', right: '30%' },
      
      // Bottom row inners
      { bottom: '15%', left: '30%' },
      { bottom: '15%', right: '30%' },

      // Middle sides
      { top: '50%', left: '8%' },
      { top: '50%', right: '8%' },
      
      // Middle inners (closer to center text)
      { top: '35%', left: '20%' },
      { top: '35%', right: '20%' },
      { bottom: '35%', left: '20%' },
      { bottom: '35%', right: '20%' },

      // Center verticals
      { top: '10%', left: '50%', transform: 'translateX(-50%)' },
      { bottom: '10%', left: '50%', transform: 'translateX(-50%)' },

      // Extra fillers (Added for density)
      { top: '22%', left: '12%' },
      { top: '22%', right: '12%' },
      { bottom: '22%', left: '12%' },
      { bottom: '22%', right: '12%' },
      { top: '65%', left: '40%' },
      { bottom: '65%', right: '40%' },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-6 animate-fade-in bg-vibe-red text-white overflow-hidden">
      
      <style>{`
        @keyframes headBob {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(5px) rotate(-5deg); }
          50% { transform: translateY(0) rotate(0deg); }
          75% { transform: translateY(5px) rotate(5deg); }
        }
        .dancing {
          animation: headBob 0.6s infinite ease-in-out;
        }
      `}</style>

      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-50 mix-blend-multiply">
        {treePositions.map((pos, i) => (
            <img 
                key={i}
                src={treeUrl}
                alt=""
                className="absolute w-10 h-10 md:w-14 md:h-14 object-contain"
                style={pos}
            />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center w-full">
        {/* Reindeer interactive element */}
        <div 
            onClick={() => setIsDancing(!isDancing)}
            className={`cursor-pointer mb-8 transition-transform active:scale-95 ${isDancing ? 'dancing' : 'hover:-translate-y-2 hover:rotate-2'}`}
            title="Click to dance!"
        >
            <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg filter drop-shadow-black">
                {/* Antlers */}
                <path d="M25 35C20 30 15 35 10 30" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                <path d="M20 32L22 25" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                <path d="M75 35C80 30 85 35 90 30" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                <path d="M80 32L78 25" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                
                {/* Ears */}
                <ellipse cx="30" cy="45" rx="5" ry="8" fill="white" transform="rotate(-30 30 45)"/>
                <ellipse cx="70" cy="45" rx="5" ry="8" fill="white" transform="rotate(30 70 45)"/>

                {/* Face */}
                <path d="M30 40H70V70C70 85 50 90 50 90C50 90 30 85 30 70V40Z" fill="white"/>
                
                {/* Eyes */}
                <circle cx="40" cy="55" r="4" fill="#050505"/>
                <circle cx="60" cy="55" r="4" fill="#050505"/>
                
                {/* Nose (Red) */}
                <circle cx="50" cy="70" r="8" fill="#FF0000" className="animate-pulse"/>
                
                {/* Shine on Nose */}
                <circle cx="53" cy="68" r="2" fill="white" fillOpacity="0.8"/>
            </svg>
        </div>

        {/* Only "XMAS VIBES" turns green on hover. "x DIESEL" stays white. */}
        <h1 className="font-display text-5xl md:text-8xl mb-12 tracking-tighter text-center leading-none drop-shadow-xl transition-colors duration-300 hover:text-[#006837] cursor-default">
            XMAS<br/>VIBES<br/>
            <span className="text-3xl md:text-5xl block mt-2 opacity-90 tracking-normal text-white">x DIESEL</span>
        </h1>
        <div className="flex flex-col md:flex-row gap-6 w-full max-w-md">
            <button
            onClick={() => onSelect('FR')}
            className="flex-1 py-6 border-2 border-white bg-vibe-red text-white hover:bg-white hover:text-vibe-red transition-all duration-300 font-mono text-xl font-bold uppercase tracking-widest shadow-lg"
            >
            Français
            </button>
            <button
            onClick={() => onSelect('EN')}
            className="flex-1 py-6 border-2 border-white bg-vibe-red text-white hover:bg-white hover:text-vibe-red transition-all duration-300 font-mono text-xl font-bold uppercase tracking-widest shadow-lg"
            >
            English
            </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;