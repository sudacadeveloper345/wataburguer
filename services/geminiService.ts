
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDescription = async (productName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create a short, mouth-watering, appetizing description for a burger or food item named "${productName}". Keep it under 100 characters.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "Delicious homemade burger with fresh ingredients.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Delicious homemade burger with fresh ingredients.";
  }
};
