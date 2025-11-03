
import { GoogleGenAI, Chat } from "@google/genai";

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai) {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const createChatSession = (systemInstruction: string): Chat => {
  const aiInstance = getAI();
  const model = 'gemini-2.5-flash';
  
  return aiInstance.chats.create({
    model,
    config: {
      systemInstruction,
    },
  });
};
