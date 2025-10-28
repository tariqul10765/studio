import { genkit, type Genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { config } from 'dotenv';

let aiInstance: Genkit | null = null;

function initializeAi() {
  if (!aiInstance) {
    config(); // Ensure env vars are loaded
    aiInstance = genkit({
      plugins: [
        googleAI({
          apiKey: process.env.GEMINI_API_KEY,
        }),
      ],
      model: 'googleai/gemini-2.5-flash',
    });
  }
  return aiInstance;
}

// Use a proxy to lazily initialize the AI instance on first access.
export const ai = new Proxy({} as Genkit, {
  get: (target, prop) => {
    const instance = initializeAi();
    return Reflect.get(instance, prop);
  },
});
