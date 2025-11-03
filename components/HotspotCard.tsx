import React from 'react';
import { Hotspot } from '../types';
import { getTranslatedText } from '../utils/translate';

interface HotspotCardProps {
  hotspot: Hotspot;
  onAskGuide: (hotspot: Hotspot) => void;
  language: 'en' | 'ka';
}

const BirdIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 inline-block" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 011.087.121l4 4a1 1 0 001.414 0l4-4a.999.999 0 011.087-.121l2.644-1.322a1 1 0 000-1.84l-7-3zM10 6a1 1 0 00-1 1v3a1 1 0 102 0V7a1 1 0 00-1-1z" />
    </svg>
);

const TimeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 inline-block" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.415L11 9.586V6z" clipRule="evenodd" />
    </svg>
);


export const HotspotCard: React.FC<HotspotCardProps> = ({ hotspot, onAskGuide, language }) => {
  const notableBirdsText = hotspot.notableBirds.map(bird => getTranslatedText(bird, language)).join(', ');

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform transform hover:-translate-y-1 hover:shadow-2xl">
      <img src={hotspot.image} alt={hotspot.name.en} className="w-full h-48 object-cover" />
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-brand-green">{getTranslatedText(hotspot.name, language)}</h3>
        <p className="text-sm text-gray-500 mb-2">{getTranslatedText(hotspot.location, language)}</p>
        <p className="text-gray-700 text-sm mb-4 flex-grow">{getTranslatedText(hotspot.description, language)}</p>
        
        <div className="text-xs text-gray-600 mb-4 space-y-2">
            <p><span className="font-semibold">{getTranslatedText({ en: 'Habitat', ka: 'ಆವಾಸಸ್ಥಾನ' }, language)}:</span> {getTranslatedText(hotspot.habitat, language)}</p>
            <div className="flex items-start">
                <BirdIcon />
                <div>
                    <span className="font-semibold">{getTranslatedText({ en: 'Notable Birds', ka: 'ಗಮನಾರ್ಹ ಪಕ್ಷಿಗಳು' }, language)}:</span> {notableBirdsText}
                </div>
            </div>
             <div className="flex items-center">
                <TimeIcon />
                <div>
                    <span className="font-semibold">{getTranslatedText({ en: 'Best Time', ka: 'ಉತ್ತಮ ಸಮಯ' }, language)}:</span> {getTranslatedText(hotspot.bestTimes, language)}
                </div>
            </div>
        </div>

        <div className="mt-auto pt-4 border-t border-gray-200 flex flex-col sm:flex-row gap-2">
          <button 
            className="flex-1 text-center bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-md text-sm hover:bg-gray-300 transition"
            onClick={() => alert(getTranslatedText({ en: 'Feature coming soon!', ka: 'ವೈಶಿಷ್ಟ್ಯ ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ!' }, language))}
          >
            {getTranslatedText({ en: 'Nearby Hotspots', ka: 'ಹತ್ತಿರದ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು' }, language)}
          </button>
          <button 
            onClick={() => onAskGuide(hotspot)}
            className="flex-1 text-center bg-brand-light-green text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-brand-green transition"
          >
            {getTranslatedText({ en: 'Ask a Guide', ka: 'ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಕೇಳಿ' }, language)}
          </button>
        </div>
      </div>
    </div>
  );
};