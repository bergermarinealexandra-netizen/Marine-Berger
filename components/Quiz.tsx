import React, { useState } from 'react';
import { Question, QuizContent, Answer } from '../types';
import confetti from 'https://esm.sh/canvas-confetti@1.9.2';

interface Props {
  content: QuizContent;
  onComplete: (traits: string[]) => void;
}

const Quiz: React.FC<Props> = ({ content, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Answer[]>([]);

  const currentQuestion = content.questions[currentQuestionIndex];

  const handleAnswer = (answer: Answer) => {
    // TRIGGER CONFETTI
    const colors = ['#FF2A00', '#006837', '#ffffff']; // Red, Green, White
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: colors,
      disableForReducedMotion: true,
      zIndex: 100
    });

    const newAnswers = [...selectedAnswers, answer];
    setSelectedAnswers(newAnswers);

    if (currentQuestionIndex < content.questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
      }, 400); // Slightly longer delay to enjoy confetti
    } else {
      // Finished
      const traits = newAnswers.map(a => a.trait);
      onComplete(traits);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      // Move back one index
      setCurrentQuestionIndex(prev => prev - 1);
      // Remove the last answer so the user can re-select
      setSelectedAnswers(prev => prev.slice(0, -1));
    }
  };

  return (
    <div className="flex flex-col min-h-screen p-6 max-w-2xl mx-auto relative overflow-hidden md:overflow-visible">
      
      {/* 
        CARTOON GARLANDS 
        Moved closer to the center using a fixed container with max-width and positioning
      */}
      <div className="fixed inset-0 pointer-events-none hidden md:flex justify-center items-start z-0">
          {/* Changed max-w-4xl to max-w-5xl to push garlands slightly further away from the center card */}
          <div className="relative w-full max-w-5xl h-full">
            
            {/* Left Side Garlands */}
            <div className="absolute top-0 left-8 lg:left-0 bottom-0 w-16 opacity-80 scale-90 origin-top">
               {/* Background Layer Garland */}
               <svg viewBox="0 0 50 400" preserveAspectRatio="none" className="w-full h-full drop-shadow-sm blur-[1px]">
                <path d="M25 0 Q 45 50 25 100 Q 5 150 25 200 Q 45 250 25 300 Q 5 350 25 400" stroke="#004d28" strokeWidth="3" fill="none" />
               </svg>
            </div>
            <div className="absolute top-0 left-12 lg:left-12 bottom-0 w-16">
                {/* Main Foreground Garland */}
                <svg viewBox="0 0 50 400" preserveAspectRatio="none" className="w-full h-full drop-shadow-md">
                <path d="M25 0 Q 5 50 25 100 Q 45 150 25 200 Q 5 250 25 300 Q 45 350 25 400" stroke="#006837" strokeWidth="4" fill="none" />
                <path d="M25 0 Q 0 20 20 40" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 50 Q 0 70 20 90" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 100 Q 0 120 20 140" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 150 Q 0 170 20 190" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 200 Q 0 220 20 240" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 250 Q 0 270 20 290" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 300 Q 0 320 20 340" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 350 Q 0 370 20 390" stroke="#006837" strokeWidth="2" fill="none" />
                <circle cx="20" cy="40" r="5" fill="#FF2A00" className="animate-pulse" />
                <circle cx="10" cy="90" r="5" fill="#FFD700" className="animate-pulse delay-75" />
                <circle cx="20" cy="140" r="5" fill="#FF2A00" className="animate-pulse delay-150" />
                <circle cx="10" cy="190" r="5" fill="#00C2FF" className="animate-pulse delay-100" />
                <circle cx="20" cy="240" r="5" fill="#FF00FF" className="animate-pulse delay-300" />
                <circle cx="10" cy="290" r="5" fill="#FF2A00" className="animate-pulse delay-200" />
                <circle cx="20" cy="340" r="5" fill="#FFD700" className="animate-pulse delay-500" />
                <circle cx="10" cy="390" r="5" fill="#00C2FF" className="animate-pulse delay-700" />
                </svg>
            </div>


            {/* Right Side Garlands */}
            <div className="absolute top-0 right-8 lg:right-0 bottom-0 w-16 opacity-80 scale-90 origin-top">
                {/* Background Layer Garland */}
               <svg viewBox="0 0 50 400" preserveAspectRatio="none" className="w-full h-full drop-shadow-sm blur-[1px] transform scale-x-[-1]">
                <path d="M25 0 Q 45 50 25 100 Q 5 150 25 200 Q 45 250 25 300 Q 5 350 25 400" stroke="#004d28" strokeWidth="3" fill="none" />
               </svg>
            </div>
            <div className="absolute top-0 right-12 lg:right-12 bottom-0 w-16">
                {/* Main Foreground Garland */}
                <svg viewBox="0 0 50 400" preserveAspectRatio="none" className="w-full h-full drop-shadow-md transform scale-x-[-1]">
                <path d="M25 0 Q 5 50 25 100 Q 45 150 25 200 Q 5 250 25 300 Q 45 350 25 400" stroke="#006837" strokeWidth="4" fill="none" />
                <path d="M25 0 Q 0 20 20 40" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 50 Q 0 70 20 90" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 100 Q 0 120 20 140" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 150 Q 0 170 20 190" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 200 Q 0 220 20 240" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 250 Q 0 270 20 290" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 300 Q 0 320 20 340" stroke="#006837" strokeWidth="2" fill="none" />
                <path d="M25 350 Q 0 370 20 390" stroke="#006837" strokeWidth="2" fill="none" />
                <circle cx="20" cy="40" r="5" fill="#FF2A00" className="animate-pulse delay-300" />
                <circle cx="10" cy="90" r="5" fill="#FFD700" className="animate-pulse delay-100" />
                <circle cx="20" cy="140" r="5" fill="#FF2A00" className="animate-pulse delay-500" />
                <circle cx="10" cy="190" r="5" fill="#00C2FF" className="animate-pulse delay-200" />
                <circle cx="20" cy="240" r="5" fill="#FF00FF" className="animate-pulse delay-700" />
                <circle cx="10" cy="290" r="5" fill="#FF2A00" className="animate-pulse delay-150" />
                <circle cx="20" cy="340" r="5" fill="#FFD700" className="animate-pulse delay-400" />
                <circle cx="10" cy="390" r="5" fill="#00C2FF" className="animate-pulse delay-600" />
                </svg>
            </div>
          </div>
      </div>

      {/* 
         QUESTION CONTAINER
         Removed pt-24 from parent and added py-24 here to ensure proper vertical spacing while centered
      */}
      <div className="flex-grow flex flex-col justify-center animate-slide-up relative z-10 py-12 md:py-0">
        <div className="border-2 border-vibe-red p-6 md:p-10 bg-neutral-950/80 backdrop-blur-sm w-full relative">
            
            {/* Back Button */}
            {currentQuestionIndex > 0 && (
                <button 
                    onClick={handleBack}
                    className="absolute top-4 right-4 md:right-auto md:top-[-2.5rem] md:left-0 text-sm font-mono uppercase tracking-widest text-neutral-400 hover:text-vibe-red transition-colors flex items-center gap-2"
                >
                    <span>←</span> {content.ui.back}
                </button>
            )}

            <h2 className="font-display text-4xl md:text-5xl mb-12 uppercase leading-tight drop-shadow-lg text-center md:text-left">
            {currentQuestion.question}
            </h2>

            <div className="flex flex-col gap-4">
            {currentQuestion.answers.map((answer) => (
                <button
                key={answer.id}
                onClick={() => handleAnswer(answer)}
                className="group text-left p-6 border border-neutral-800 bg-neutral-900/80 backdrop-blur-sm hover:border-white hover:bg-neutral-800 transition-all duration-200 active:scale-[0.98] active:bg-white active:text-black"
                >
                <span className="font-sans text-lg md:text-xl font-bold group-hover:translate-x-2 transition-transform inline-block">
                    {answer.text}
                </span>
                </button>
            ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;