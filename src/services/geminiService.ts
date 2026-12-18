import { GoogleGenAI } from "@google/genai";

export const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
export const isGeminiAvailable = !!process.env.GEMINI_API_KEY;
export const GEMINI_MODEL_TTS = "gemini-2.5-flash-preview-tts";

export const generateGameDialogue = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating dialogue:", error);
    return null;
  }
};
