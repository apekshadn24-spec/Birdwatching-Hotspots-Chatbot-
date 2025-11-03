import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Hotspot, ChatMessage } from '../types';
import { createChatSession } from '../services/geminiService';
import type { Chat } from '@google/genai';
import { getTranslatedText } from '../utils/translate';


interface ChatModalProps {
  hotspot: Hotspot | null;
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'ka';
}

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
  </svg>
);

export const ChatModal: React.FC<ChatModalProps> = ({ hotspot, isOpen, onClose, language }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chat, setChat] = useState<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hotspot) {
      const hotspotName = getTranslatedText(hotspot.name, language);
      
      const systemInstruction = language === 'ka'
        ? `ನೀವು ಸ್ನೇಹಪರ ಮತ್ತು ಪರಿಣಿತ ಪಕ್ಷಿ ವೀಕ್ಷಣೆ ಮಾರ್ಗದರ್ಶಿ. ಪಕ್ಷಿವೀಕ್ಷಣೆಯ ಬಗ್ಗೆ ಸಹಾಯಕವಾದ ಮತ್ತು ಸಂಕ್ಷಿಪ್ತ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸಿ. ಬಳಕೆದಾರರು ಪ್ರಸ್ತುತ '${hotspotName}' ಬಗ್ಗೆ ಆಸಕ್ತಿ ಹೊಂದಿದ್ದಾರೆ. ಸ್ನೇಹಪರ ಶುಭಾಶಯದೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ ಮತ್ತು ನೀವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು ಎಂದು ಕೇಳಿ.`
        : `You are a friendly and expert birdwatching guide. Provide helpful and concise information about birdwatching. The user is currently interested in '${hotspotName}'. Start with a friendly greeting and ask how you can help.`;

      const newChat = createChatSession(systemInstruction);
      setChat(newChat);
      
      const initialMessageText = language === 'ka'
        ? `ನಮಸ್ಕಾರ! ನಾನು '${hotspotName}' ಗಾಗಿ ನಿಮ್ಮ AI ಮಾರ್ಗದರ್ಶಿ. ಈ ಅದ್ಭುತ ಪಕ್ಷಿ ವೀಕ್ಷಣಾ ಸ್ಥಳದ ಬಗ್ಗೆ ನೀವು ಏನನ್ನು ತಿಳಿಯಲು ಬಯಸುತ್ತೀರಿ?`
        : `Hello! I'm your AI guide for '${hotspotName}'. What would you like to know about this fantastic birding spot?`;

      const initialMessage: ChatMessage = {
        role: 'model',
        parts: [{ text: initialMessageText }],
      };
      setMessages([initialMessage]);
    }
  }, [hotspot, language]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  const sendMessage = useCallback(async () => {
    if (!input.trim() || isLoading || !chat) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chat.sendMessageStream({ message: input });
      let modelResponse = '';
      
      const modelMessage: ChatMessage = { role: 'model', parts: [{ text: '' }]};
      setMessages((prev) => [...prev, modelMessage]);

      for await (const chunk of response) {
        modelResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].parts[0].text = modelResponse;
          return newMessages;
        });
      }

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessageText = getTranslatedText({ en: 'Sorry, something went wrong. Please try again.', ka: 'ಕ್ಷಮಿಸಿ, ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' }, language);
      const errorMessage: ChatMessage = { role: 'model', parts: [{ text: errorMessageText }] };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, chat, language]);

  if (!isOpen || !hotspot) return null;

  const askAGuideText = { en: 'Ask a Guide', ka: 'ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಕೇಳಿ' };
  const placeholderText = { en: 'Ask about birds, trails, or tips...', ka: 'ಪಕ್ಷಿಗಳು, ಹಾದಿಗಳು, ಅಥವಾ ಸಲಹೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ...' };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-brand-beige rounded-lg shadow-2xl w-full max-w-2xl h-[90vh] max-h-[700px] flex flex-col transform transition-all duration-300 ease-out scale-95 opacity-0 animate-fade-in-scale">
        <header className="flex items-center justify-between p-4 border-b border-gray-300 bg-brand-green text-white rounded-t-lg">
          <h2 className="text-xl font-bold">{getTranslatedText(askAGuideText, language)}: {getTranslatedText(hotspot.name, language)}</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-white/20 transition">
            <CloseIcon />
          </button>
        </header>

        <main className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-md p-3 rounded-lg ${msg.role === 'user' ? 'bg-brand-light-green text-white' : 'bg-white shadow-sm'}`}>
                <p className="text-sm" dangerouslySetInnerHTML={{ __html: msg.parts[0].text.replace(/\n/g, '<br />') }} />
              </div>
            </div>
          ))}
           {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-md p-3 rounded-lg bg-white shadow-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:0.4s]"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </main>

        <footer className="p-4 border-t border-gray-300 bg-white rounded-b-lg">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder={getTranslatedText(placeholderText, language)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-light-green"
              disabled={isLoading}
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              className="bg-brand-green text-white p-3 rounded-full hover:bg-opacity-90 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
            >
              <SendIcon />
            </button>
          </div>
        </footer>
      </div>
      <style>{`
        @keyframes fade-in-scale {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in-scale { animation: fade-in-scale 0.3s forwards; }
      `}</style>
    </div>
  );
};