
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const performDeepAnalysis = async (logs: string[], context: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const prompt = `
    You are AUTONYX v3.0, the Self-Healing Architect.
    SYSTEM CONTEXT: ${context}
    RECENT LOGS:
    ${logs.slice(-15).join('\n')}
    
    1. Analyze the root cause.
    2. Generate a fail-safe remediation plan.
    3. Provide the specific code diff or command to execute.
    4. Predict the outcome.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 4000 },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rootCause: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            plan: { type: Type.ARRAY, items: { type: Type.STRING } },
            diff: { type: Type.STRING },
            testCase: { type: Type.STRING }
          },
          required: ['rootCause', 'confidence', 'plan', 'diff']
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini Deep Analysis Error:", error);
    return null;
  }
};

export const compressMemory = async (cycleLogs: any[]) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const prompt = `Synthesize this DevOps cycle into a single 'Neural Pattern' for long-term memory: ${JSON.stringify(cycleLogs)}`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            pattern: { type: Type.STRING },
            solution: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) { return null; }
};
