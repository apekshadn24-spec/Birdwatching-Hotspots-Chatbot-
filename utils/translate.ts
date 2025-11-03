import { BilingualText } from './types';

export const getTranslatedText = (bilingualText: BilingualText, lang: 'en' | 'ka'): string => {
  // Return the text for the selected language, fallback to English if the translation is missing.
  return bilingualText[lang] || bilingualText.en;
};