export type Language = 'FR' | 'EN';

export interface Answer {
  id: string;
  text: string;
  trait: string; // Used for prompt engineering
}

export interface Question {
  id: number;
  question: string;
  answers: Answer[];
}

export interface QuizContent {
  questions: Question[];
  ui: {
    next: string;
    back: string; 
    generating: string;
    loadingSubtitle: string; 
    share: string;
    editPlaceholder: string;
    shareTitle: string;
    shareText: string;
    restart: string;
    songLabel: string;
    listenSpotify: string;
  };
}

export interface GeneratedCard {
  imageUrl: string; // Base64 or URL
  message: string;
  song: {
    title: string;
    artist: string;
    url: string;
  };
}

export enum AppState {
  LANGUAGE_SELECT,
  QUIZ,
  GENERATING,
  RESULT,
  SHARE
}