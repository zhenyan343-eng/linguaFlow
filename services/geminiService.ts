import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GeminiModel } from "../types";

// Initialize Gemini Client
// The API key is assumed to be available in the environment as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const translateText = async (
  text: string,
  targetLang: string,
  model: GeminiModel,
  context?: string
): Promise<string> => {
  try {
    const systemInstruction = `You are a professional translator. Translate the following text into ${targetLang}. 
    ${context ? `Context/Tone: ${context}` : ''}
    Return ONLY the translated text, no markdown, no explanations.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: text,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.3, // Lower temperature for more deterministic translations
      },
    });

    return response.text || "Translation failed to generate text.";
  } catch (error) {
    console.error("Gemini Translation Error:", error);
    throw new Error("Failed to translate text via Gemini API.");
  }
};

export const analyzeTranslation = async (
  original: string,
  translated: string,
  targetLang: string
): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GeminiModel.PRO, // Use Pro for deeper reasoning
      contents: `
        Analyze this translation quality.
        Source: "${original}"
        Target (${targetLang}): "${translated}"
        
        Provide a brief critique (max 3 sentences) on accuracy and nuance.
      `,
    });

    return response.text || "Analysis failed.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Could not perform analysis.";
  }
};
