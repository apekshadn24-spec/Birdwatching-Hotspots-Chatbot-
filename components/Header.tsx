import React from 'react';
import { getTranslatedText } from '../utils/translate';

const FeatherIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 sm:h-10 sm:w-10 inline-block mr-3 text-brand-light-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path>
    <line x1="16" y1="8" x2="2" y2="22"></line>
    <line x1="17.5" y1="15" x2="9" y2="15"></line>
  </svg>
);

interface HeaderProps {
  language: 'en' | 'ka';
  setLanguage: (lang: 'en' | 'ka') => void;
}


export const Header: React.FC<HeaderProps> = ({ language, setLanguage }) => {
  const title = { en: "Birdwatching Hotspots", ka: "ಪಕ್ಷಿವೀಕ್ಷಣೆ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು" };
  const subtitle = { en: "Your AI-powered guide to the world of birds", ka: "ಪಕ್ಷಿ ಪ್ರಪಂಚಕ್ಕೆ ನಿಮ್ಮ AI-ಚಾಲಿತ ಮಾರ್ಗದರ್ಶಿ" };

  return (
    <header className="bg-brand-green text-white py-4 sm:py-6 shadow-lg relative">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight flex items-center justify-center">
          <FeatherIcon />
          {getTranslatedText(title, language)}
        </h1>
        <p className="mt-2 text-brand-beige opacity-90">{getTranslatedText(subtitle, language)}</p>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 right-4 flex space-x-1 bg-brand-dark/50 p-1 rounded-full">
        <button 
          onClick={() => setLanguage('en')}
          className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${language === 'en' ? 'bg-brand-light-green text-white' : 'text-brand-beige hover:bg-white/20'}`}
          aria-label="Switch to English"
        >
          EN
        </button>
        <button 
          onClick={() => setLanguage('ka')}
          className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${language === 'ka' ? 'bg-brand-light-green text-white' : 'text-brand-beige hover:bg-white/20'}`}
          aria-label="Switch to Kannada"
        >
          ಕ
        </button>
      </div>
    </header>
  );
};