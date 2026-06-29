import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const ai = new GoogleGenAI({
  apiKey: GEMINI_API_KEY,
});

export const aiService = {
  getRecommendations: async (prompt: string) => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Recommend some movies or TV shows based on this: ${prompt}. Give a brief explanation for each recommendation.`,
      });

      return response.text || "No recommendations found.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Sorry, I couldn't get recommendations at this time.";
    }
  },
};