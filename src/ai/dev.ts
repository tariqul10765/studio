import { config } from 'dotenv';
config();

// Important: This import must be after the config() call.
import '@/ai/flows/product-recommendations.ts';
