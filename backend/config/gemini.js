import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY?.trim();
if (!apiKey) {
  throw new Error("Renseignez GEMINI_API_KEY dans backend/.env");
}

const client = new GoogleGenAI({ apiKey, httpOptions: { timeout: 30_000 } });
const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.1-flash-lite";

export async function generateContent(prompt) {
  try {
    const response = await client.models.generateContent({ model, contents: prompt });
    const text = response.text?.trim();
    if (!text) {
      throw new Error("Réponse vide");
    }
    return text;
  } catch (cause) {
    throw Object.assign(new Error("La génération Gemini a échoué", { cause }), {
      status: 502,
    });
  }
}
