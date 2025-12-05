import { GoogleGenAI, Type } from "@google/genai";
import { PoolConcept } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generatePoolConcept = async (userPrompt: string): Promise<PoolConcept | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `The user wants a swimming pool concept. Here is their request: "${userPrompt}". 
      Act as a world-class swimming pool architect. 
      Provide a sophisticated concept name, a compelling description, an estimated cost range (in MYR - Malaysian Ringgit), recommended materials, maintenance level, and the general vibe.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            conceptName: { type: Type.STRING },
            description: { type: Type.STRING },
            estimatedCostRange: { type: Type.STRING, description: "e.g. MYR 80,000 - MYR 120,000" },
            recommendedMaterials: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            maintenanceLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
            vibe: { type: Type.STRING, description: "Short adjective description e.g. Tropical Luxury" }
          },
          required: ["conceptName", "description", "estimatedCostRange", "recommendedMaterials", "maintenanceLevel", "vibe"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as PoolConcept;
    }
    return null;
  } catch (error) {
    console.error("Error generating pool concept:", error);
    throw error;
  }
};