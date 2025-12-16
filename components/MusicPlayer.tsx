import React, { useState, useRef } from 'react';

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Audio play blocked", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed top-6 right-6 z-[60]">
      <audio 
        ref={audioRef} 
        loop 
        src="https://cdn.pixabay.com/download/audio/2022/11/22/audio_febc508520.mp3?filename=christmas-lofi-126689.mp3" 
      />
      <button 
        onClick={togglePlay}
        className={`w-12 h-12 flex items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 border ${isPlaying ? 'bg-white text-vibe-red border-white' : 'bg-black/30 text-white border-white/20'}`}
        aria-label="Toggle Music"
      >
        {isPlaying ? (
          /* Speaker ON */
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 2.485.199 4.885.598 7.218.312 1.815 1.884 3.011 3.55 2.531l.488-.141 3.468 3.468c.944.944 2.56.275 2.56-1.06V4.06zM17.78 9.22a.75.75 0 011.06 0c.93 1 1.41 2.215 1.41 3.28 0 1.065-.48 2.28-1.41 3.28a.75.75 0 01-1.06-1.06c.69-.742.97-1.578.97-2.22s-.28-1.478-.97-2.22a.75.75 0 010-1.06z" />
            <path d="M19.9 7.1a.75.75 0 011.06 0c1.49 1.6 2.29 3.655 2.29 5.4 0 1.745-.8 3.8-2.29 5.4a.75.75 0 11-1.06-1.06c1.25-1.342 1.85-2.978 1.85-4.34 0-1.362-.6-2.998-1.85-4.34a.75.75 0 010-1.06z" />
          </svg>
        ) : (
          /* Speaker OFF */
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 opacity-60">
             <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 2.485.199 4.885.598 7.218.312 1.815 1.884 3.011 3.55 2.531l.488-.141 3.468 3.468c.944.944 2.56.275 2.56-1.06V4.06zM17.78 9.22a.75.75 0 10-1.06 1.06L18.44 12l-1.72 1.72a.75.75 0 101.06 1.06l1.72-1.72 1.72 1.72a.75.75 0 101.06-1.06L20.56 12l1.72-1.72a.75.75 0 10-1.06-1.06l-1.72 1.72-1.72-1.72z" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default MusicPlayer;