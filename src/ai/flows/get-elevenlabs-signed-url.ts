'use server';

/**
 * @fileOverview Provides a signed URL for the ElevenLabs WebSocket.
 *
 * - `getElevenLabsSignedUrl` - A function that returns a WebSocket URL.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { ElevenLabsClient } from 'elevenlabs';

const AGENT_ID = "agent_9601k1vj4ffqf6dafbzgk46e5yqe";
const USER_ID = "inflowcash_user"; // A unique identifier for the user

const GetElevenLabsSignedUrlOutputSchema = z.object({
  url: z.string().describe('The signed WebSocket URL for the ElevenLabs agent.'),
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
    const elevenlabs = new ElevenLabsClient({
        apiKey: process.env.ELEVENLABS_API_KEY
    });
    
    const { url } = await elevenlabs.agents.getConversationUrl(AGENT_ID, USER_ID);

    return { url };
  }
);
