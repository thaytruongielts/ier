
import { GoogleGenAI, Type } from "@google/genai";
import { Question, GradingResult } from "./types";

// Always use named parameter for apiKey and obtain from process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function gradeAnswer(question: Question, context: string, userAnswer: string): Promise<GradingResult> {
  // Use gemini-3-flash-preview for basic/complex text evaluation
  const model = "gemini-3-flash-preview";

  const prompt = `
    Context Text: ${context}
    Question: ${question.text}
    User's Answer: "${userAnswer}"

    Evaluate if the user's answer is correct based on the context. 
    Be lenient with short titles or phrasing, as long as the core meaning is correct.
    For Yes/No questions, only "Yes" (True) or "No" (False) logic applies.
    For Paragraph Selection (a, b, or c):
    - Paragraph a (Traditional Family definition) is descriptive.
    - Paragraph b (Grandparents) develops an argument.
    - Paragraph c (Family-friendly society) shows cause and effect (the results of making it friendly).

    Return JSON format only.
  `;

  try {
    // Use ai.models.generateContent directly
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isCorrect: { type: Type.BOOLEAN },
            explanation: { type: Type.STRING }
          },
          required: ["isCorrect"],
          propertyOrdering: ["isCorrect", "explanation"]
        }
      }
    });

    // Use response.text property to get the string output
    const result = JSON.parse(response.text || '{"isCorrect": false}');
    return result as GradingResult;
  } catch (error) {
    console.error("Grading error:", error);
    // Fallback logic for common certainties
    return { isCorrect: false, explanation: "Error communicating with AI." };
  }
}
