
import { GoogleGenAI, Type } from "@google/genai";
import { Multiplier } from '../types';

const getApiKey = () => {
    const key = process.env.API_KEY;
    if (!key) {
        // In a real app, you'd want to handle this more gracefully.
        // For this context, we alert and throw to stop execution.
        alert("API key is not configured. Please set the API_KEY environment variable.");
        throw new Error("API key not found.");
    }
    return key;
};

const PROMPT = `
You are the logic for a casino wheel game. A spin is requested.
The wheel has 36 segments with the following multipliers and counts:
- One segment is 48x.
- Three segments are 6x.
- Six segments are 3x.
- Twenty-six segments are 2x.

Based on these probabilities, randomly select a winning multiplier.
Return the result as a JSON object with a single key "winner". The value should be a number.
Example: {"winner": 2}
`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    winner: {
      type: Type.NUMBER,
      description: "The winning multiplier",
    },
  },
  required: ["winner"],
};

export const getSpinResult = async (): Promise<Multiplier> => {
  try {
    const ai = new GoogleGenAI({ apiKey: getApiKey() });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: PROMPT,
      config: {
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
      },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);
    
    if (result && typeof result.winner === 'number') {
        return result.winner as Multiplier;
    } else {
        console.error("Invalid response format from Gemini:", result);
        // Fallback to a default value in case of unexpected response
        return 2;
    }
  } catch (error) {
    console.error("Error fetching spin result from Gemini:", error);
    // In case of an API error, return a default "safe" result.
    return 2;
  }
};
