import { config } from 'dotenv';
config();

import '@/ai/flows/ai-assisted-prompting.ts';
import '@/ai/flows/ai-consultation.ts';
import '@/ai/flows/text-to-speech.ts';
import '@/ai/flows/get-elevenlabs-signed-url.ts';
import '@/ai/flows/natalie-response.ts';
