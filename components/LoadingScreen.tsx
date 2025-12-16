import React from 'react';

interface Props {
  text: string;
  subtitle: string;
}

const LoadingScreen: React.FC<Props> = ({ text, subtitle }) => {
  // Reverted to the original Pinterest tree URL
  const treeUrl = "https://i.pinimg.com/736x/b2/8e/71/b28e71f4f9479040daa8fb5b0a5221d2.jpg";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-vibe-red p-6 text-white">
      <div className="relative mb-8 perspective-1000">
        {/* Rotating Tree Image */}
        {/* Added padding (p-4) and changed object-contain to give space around the tree inside the circle */}
        <div className="w-40 h-40 animate-[spin_3s_linear_infinite] origin-center rounded-full overflow-hidden flex items-center justify-center bg-white border-4 border-white shadow-xl">
            <img 
                src={treeUrl} 
                alt="Loading" 
                className="w-full h-full object-contain p-4 mix-blend-multiply contrast-125 brightness-110" 
            />
        </div>
      </div>
      <h1 className="font-display text-2xl md:text-3xl uppercase tracking-tighter mb-2">{text}</h1>
      <h2 className="font-mono text-sm md:text-base animate-pulse uppercase tracking-widest text-center font-bold max-w-xs whitespace-pre-line text-white/80">
        {subtitle}
      </h2>
    </div>
  );
};

export default LoadingScreen;