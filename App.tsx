import React, { useState } from 'react';
import { AppState, Language, GeneratedCard } from './types';
import { CONTENT } from './constants';
import { generateCardContent } from './services/geminiService';
import LanguageSelector from './components/LanguageSelector';
import Quiz from './components/Quiz';
import LoadingScreen from './components/LoadingScreen';
import CardEditor from './components/CardEditor';
import MusicPlayer from './components/MusicPlayer';
import ShareScreen from './components/ShareScreen';
import DieselLogo from './components/DieselLogo';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANGUAGE_SELECT);
  const [language, setLanguage] = useState<Language>('EN');
  const [generatedCard, setGeneratedCard] = useState<GeneratedCard | null>(null);
  
  // Handlers
  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setAppState(AppState.QUIZ);
  };

  const handleQuizComplete = async (traits: string[]) => {
    setAppState(AppState.GENERATING);
    try {
      const card = await generateCardContent(language, traits);
      setGeneratedCard(card);
      setAppState(AppState.RESULT);
    } catch (error) {
      console.error("Failed to generate", error);
      // Fallback for error state - normally would show error UI
      setGeneratedCard({
        imageUrl: 'https://picsum.photos/1000/1000',
        message: language === 'FR' ? "Oups, l'IA a fait une sieste. Réessaie ?" : "Oops, AI took a nap. Retry?",
        song: { title: "Error", artist: "Try Again", url: "#" }
      });
      setAppState(AppState.RESULT);
    }
  };

  const handleRestart = () => {
      setAppState(AppState.LANGUAGE_SELECT);
      setGeneratedCard(null);
  };

  const handleGoToShare = () => {
      setAppState(AppState.SHARE);
  };

  const handleBackFromShare = () => {
      setAppState(AppState.RESULT);
  };

  const toggleLanguage = () => {
      setLanguage(prev => prev === 'EN' ? 'FR' : 'EN');
  };

  // Render Logic
  const content = CONTENT[language];

  return (
    <div className="antialiased text-white bg-neutral-950 min-h-screen selection:bg-vibe-red selection:text-white overflow-x-hidden">
      <DieselLogo />
      <MusicPlayer />
      
      {/* Global Language Toggle (Visible unless on the initial selection screen or during generation) */}
      {appState !== AppState.LANGUAGE_SELECT && appState !== AppState.GENERATING && (
         <div className="fixed top-6 right-20 z-[60]">
            <button 
                onClick={toggleLanguage}
                className="h-12 w-12 rounded-full backdrop-blur-md border border-white/20 bg-black/30 text-white font-mono text-sm font-bold flex items-center justify-center hover:bg-white hover:text-black transition-all"
                title="Switch Language"
            >
                {language}
            </button>
         </div>
      )}

      {appState === AppState.LANGUAGE_SELECT && (
        <LanguageSelector onSelect={handleLanguageSelect} />
      )}

      {appState === AppState.QUIZ && (
        <Quiz content={content} onComplete={handleQuizComplete} />
      )}

      {appState === AppState.GENERATING && (
        <LoadingScreen 
            text={content.ui.generating} 
            subtitle={content.ui.loadingSubtitle} 
        />
      )}

      {appState === AppState.RESULT && generatedCard && (
        <CardEditor 
            card={generatedCard} 
            ui={content.ui} 
            onRestart={handleRestart}
            onShare={handleGoToShare}
        />
      )}

      {appState === AppState.SHARE && generatedCard && (
          <ShareScreen 
            card={generatedCard} 
            ui={content.ui}
            onBack={handleBackFromShare} 
          />
      )}
    </div>
  );
};

export default App;