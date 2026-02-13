
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePrompt = async (promptContent: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Tu es un expert en ingénierie de prompt. 
    On va te donner un SCÉNARIO métier et le PROMPT rédigé par un utilisateur pour résoudre ce scénario.
    
    Ton rôle est d'évaluer si le prompt de l'utilisateur est efficace.
    Critères d'évaluation :
    1. Rôle : L'utilisateur a-t-il assigné un rôle pertinent à l'IA ?
    2. Contexte : Les détails du scénario sont-ils bien intégrés ?
    3. Tâche : La mission est-elle claire et sans ambiguïté ?
    4. Format : Le format de sortie est-il précisé (tableau, liste, etc.) ?
    
    Donne un score sur 100 et des conseils constructifs en français.
    
    ${promptContent}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          feedback: { type: Type.STRING, description: "Un court paragraphe résumant la qualité du prompt" },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 points forts maximum" },
          improvements: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 axes d'amélioration maximum" }
        },
        required: ["score", "feedback", "strengths", "improvements"]
      }
    }
  });

  return JSON.parse(response.text.trim());
};
