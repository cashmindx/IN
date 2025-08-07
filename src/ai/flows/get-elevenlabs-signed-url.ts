'use server';

/**
 * @fileOverview Provides a URL for the ElevenLabs WebSocket.
 *
 * - `getElevenLabsSignedUrl` - A function that returns a WebSocket URL.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AGENT_ID = "agent_9601k1vj4ffqf6dafbzgk46e5yqe";

const GetElevenLabsSignedUrlOutputSchema = z.object({
  url: z.string().describe('The WebSocket URL for ElevenLabs.'),
});

export async function getElevenLabsSignedUrl(): Promise<z.infer<typeof GetElevenLabsSignedUrlOutputSchema>> {
    return await getElevenLabsSignedUrlFlow();
}

const getElevenLabsSignedUrlFlow = ai.defineFlow(
  {
    name: 'getElevenLabsSignedUrlFlow',
    inputSchema: z.void(),
    outputSchema: GetElevenLabsSignedUrlOutputSchema,
  },
  async () => {
    const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
    if (!ELEVENLABS_API_KEY) {
      throw new Error("ElevenLabs API key is not configured.");
    }
    
    // In a real application, you might use this key to generate a short-lived
    // token for the user, but for this agent, we can construct the URL directly.
    const url = `https://elevenlabs.io/talk-to-agent/${AGENT_ID}?token=${ELEVENLABS_API_KEY}`;
    
    return { url };
  }
);
