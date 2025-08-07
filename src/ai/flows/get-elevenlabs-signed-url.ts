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
  url: z.string().describe('The web page URL for the ElevenLabs agent.'),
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
    // This is the public URL to the agent's conversation page.
    const url = `https://elevenlabs.io/app/talk-to?agent_id=${AGENT_ID}`;
    
    return { url };
  }
);
