export type BilingualText = {
  en: string;
  ka: string;
};

export interface Hotspot {
  id: number;
  name: BilingualText;
  image: string;
  description: BilingualText;
  habitat: BilingualText;
  notableBirds: BilingualText[];
  bestTimes: BilingualText;
  location: BilingualText;
  season: 'Spring' | 'Summer' | 'Autumn' | 'Winter' | 'Year-round';
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}