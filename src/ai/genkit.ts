
import {genkit, type Genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {config} from 'dotenv';

config();

let aiInstance: Genkit | null = null;

function getAi(): Genkit {
  if (aiInstance) {
    return aiInstance;
  }

  aiInstance = genkit({
    plugins: [
      googleAI({
        apiKey: process.env.GEMINI_API_KEY,
      }),
    ],
    model: 'googleai/gemini-2.5-flash',
  });

  return aiInstance;
}

// Use a getter to access the lazily-initialized instance
export const ai = new Proxy({} as Genkit, {
  get: (target, prop) => {
    return Reflect.get(getAi(), prop);
  },
});
