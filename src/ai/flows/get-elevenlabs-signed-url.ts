'use server';

/**
 * @fileOverview Provides a secure way to get a signed URL for the ElevenLabs WebSocket.
 *
 * - `getElevenLabsSignedUrl` - A function that returns a signed WebSocket URL.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { ElevenLabsClient } from 'elevenlabs';

const AGENT_ID = "agent_9601k1vj4ffqf6dafbzgk46e5yqe";
const USER_ID = "inflowcash_user"; 

const GetElevenLabsSignedUrlOutputSchema = z.object({
  signedUrl: z.string().describe('The signed WebSocket URL for ElevenLabs.'),
});

export async function getElevenLabsSignedUrl(): Promise<z.infer<typeof GetElevenLabsSignedUrlOutputSchema>> {
    return getElevenLabsSignedUrlFlow();
}

const getElevenLabsSignedUrlFlow = ai.defineFlow(
  {
    name: 'getElevenLabsSignedUrlFlow',
    inputSchema: z.void(),
    outputSchema: GetElevenLabsSignedUrlOutputSchema,
  },
  async () => {
    if (!process.env.ELEVENLABS_API_KEY) {
        throw new Error('ELEVENLABS_API_KEY is not set in the environment.');
    }
    
    const elevenlabs = new ElevenLabsClient({
        apiKey: process.env.ELEVENLABS_API_KEY,
    });

    const { signedUrl } = await elevenlabs.agents.getWebSocketUrl(AGENT_ID, USER_ID);

    return { signedUrl };
  }
);
