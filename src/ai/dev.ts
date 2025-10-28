import { config } from 'dotenv';
config();

// Important: This import must be after the config() call.
import '@/ai/flows/product-recommendations';
import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

genkit({
  plugins: [googleAI()],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
