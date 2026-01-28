import { GoogleGenAI } from "@google/genai";
import { Student } from '../types';

export const generateClassReport = async (students: Student[]): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "⚠️ API Key no configurada. No se puede generar el reporte.";
    }

    const ai = new GoogleGenAI({ apiKey });

    // Prepare data summary for the prompt
    const summary = students.map(s => {
      const breakfastList = s.breakfast && s.breakfast.length > 0 
        ? s.breakfast.join(', ') 
        : 'No registrado';
      return `- ${s.name}: ${breakfastList} ${s.customDetails ? `(${s.customDetails})` : ''}`;
    }).join('\n');

    const prompt = `
      Actúa como un nutricionista escolar amigable. 
      Analiza la siguiente lista de desayunos de mi clase de hoy:
      
      ${summary}

      1. Genera un resumen muy breve y divertido del estado general de la clase (1-2 frases).
      2. Destaca algo positivo.
      3. Da una recomendación rápida para mañana (sin regañar).
      
      Usa emojis. Mantén el tono ligero y motivador. Formato en Markdown.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "No se pudo generar el reporte.";

  } catch (error) {
    console.error("Error generating report:", error);
    return "Hubo un error al conectar con la IA para generar el reporte.";
  }
};