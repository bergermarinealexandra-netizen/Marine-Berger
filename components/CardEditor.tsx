import React, { useState, useRef, useEffect } from 'react';
import { GeneratedCard, QuizContent } from '../types';

interface Props {
  card: GeneratedCard;
  ui: QuizContent['ui'];
  onRestart: () => void;
  onShare: () => void;
}

const CardEditor: React.FC<Props> = ({ card, ui, onRestart, onShare }) => {
  const [message, setMessage] = useState(card.message);
  const [isEditing, setIsEditing] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Resize textarea on content change
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [message]);

  const handleShareClick = () => {
      card.message = message; 
      onShare();
  };

  const focusEditor = () => {
      if(textareaRef.current) {
          textareaRef.current.focus();
      }
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 pb-32 overflow-hidden relative">
      
      {/* Image Area - The Canvas */}
      <div 
        className="relative w-full aspect-square md:aspect-[4/5] max-w-2xl mx-auto bg-neutral-900 overflow-hidden group touch-none select-none z-10"
      >
        <img 
          src={card.imageUrl} 
          alt="AI Christmas" 
          className="w-full h-full object-cover pointer-events-none"
        />
        
        {/* DIESEL LOGO OVERLAY (Bottom Right) */}
        <img 
            src="./diesel_logo.png" 
            alt="DIESEL" 
            className="absolute bottom-4 right-4 h-6 md:h-8 w-auto object-contain opacity-90 drop-shadow-md pointer-events-none z-20"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />

        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 border border-white/20 z-20 pointer-events-none">
          <span className="font-mono text-xs text-white uppercase tracking-widest">
            AI GENERATED
          </span>
        </div>
      </div>

      {/* Editor Area */}
      <div className="p-6 max-w-2xl mx-auto w-full mt-2 relative z-10">
        
        {/* MESSAGE EDITOR */}
        <div className="flex justify-between items-end mb-2">
           <label className="block font-mono text-[10px] text-neutral-400 uppercase tracking-widest">
            Edit Message
          </label>
        </div>

        <div 
            className={`bg-neutral-900/50 border p-6 shadow-xl backdrop-blur-sm transition-all duration-300 ${isEditing ? 'border-white bg-neutral-900' : 'border-neutral-800'}`}
            onClick={focusEditor}
        >
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onFocus={() => setIsEditing(true)}
            onBlur={() => setIsEditing(false)}
            className="w-full bg-transparent text-white font-sans text-xl md:text-2xl font-bold outline-none resize-none placeholder-neutral-600 border-none p-0 leading-relaxed"
            placeholder={ui.editPlaceholder}
            rows={2}
          />
        </div>

        {/* SONG RECOMMENDATION */}
        <div className="mt-6 border border-[#1DB954] bg-[#191414] p-4 flex items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
                <p className="font-mono text-[10px] uppercase text-[#1DB954] tracking-widest mb-1">{ui.songLabel}</p>
                <div className="truncate">
                    <span className="font-display text-xl text-white uppercase mr-2">{card.song.title}</span>
                    <span className="font-mono text-xs text-neutral-400 uppercase">{card.song.artist}</span>
                </div>
            </div>
            <a 
                href={card.song.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="shrink-0 bg-[#1DB954] text-black font-bold font-mono text-xs uppercase px-3 py-2 hover:bg-white transition-colors flex items-center gap-2"
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.6.24.96.06.06.06.06.06.06zm1.44-3.3c-.3.48-.841.66-1.32.36-3.3-2.039-8.28-2.64-12.18-1.44-.54.18-1.141-.18-1.32-.72-.18-.54.18-1.14.72-1.32 4.44-1.32 9.96-.66 13.74 1.68.48.3.66.84.36 1.32.06.06.06.06 0 1.44zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.299v.001z"/>
                </svg>
                Spotify
            </a>
        </div>

        <button 
            onClick={onRestart}
            className="mt-8 mb-4 text-center w-full font-mono text-xs text-neutral-500 hover:text-white underline uppercase tracking-wider"
        >
            {ui.restart}
        </button>
      </div>

      {/* Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-neutral-950/90 backdrop-blur-md border-t border-neutral-800 flex justify-center z-50">
        <button
          onClick={handleShareClick}
          className="w-full max-w-md bg-white text-black font-display text-2xl uppercase py-4 hover:bg-vibe-red hover:text-white transition-colors duration-300"
        >
          {ui.share}
        </button>
      </div>
    </div>
  );
};

export default CardEditor;