import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { HotspotCard } from './components/HotspotCard';
import { ChatModal } from './components/ChatModal';
import { HOTSPOTS } from './constants';
import { Hotspot } from './types';
import { getTranslatedText } from './utils/translate';

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);
  const [language, setLanguage] = useState<'en' | 'ka'>('en');

  useEffect(() => {
    const title = { en: "Birdwatching Hotspots Chatbot", ka: "ಪಕ್ಷಿವೀಕ್ಷಣೆ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳ ಚಾಟ್‌ಬಾಟ್" };
    document.title = getTranslatedText(title, language);
  }, [language]);

  const handleAskGuide = useCallback((hotspot: Hotspot) => {
    setSelectedHotspot(hotspot);
    setIsChatOpen(true);
  }, []);

  const handleCloseChat = useCallback(() => {
    setIsChatOpen(false);
    setSelectedHotspot(null);
  }, []);
  
  return (
    <div className="min-h-screen bg-sky-100 font-sans">
      <Header language={language} setLanguage={setLanguage} />
      <main className="container mx-auto p-4">
        {HOTSPOTS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
            {HOTSPOTS.map(hotspot => (
              <HotspotCard 
                key={hotspot.id} 
                hotspot={hotspot}
                onAskGuide={handleAskGuide}
                language={language}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-brand-dark">{getTranslatedText({ en: 'No hotspots are currently available.', ka: 'ಪ್ರಸ್ತುತ ಯಾವುದೇ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು ಲಭ್ಯವಿಲ್ಲ.' }, language)}</p>
            <p className="text-gray-500 mt-2">{getTranslatedText({ en: 'Please check back later.', ka: 'ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ.' }, language)}</p>
          </div>
        )}
      </main>
      <ChatModal 
        isOpen={isChatOpen}
        hotspot={selectedHotspot}
        onClose={handleCloseChat}
        language={language}
      />
    </div>
  );
}

export default App;