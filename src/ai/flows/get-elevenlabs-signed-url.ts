
'use server';

/**
 * @fileOverview Provides a signed URL for the ElevenLabs agent conversation.
 *
 * - `getElevenLabsSignedUrl` - A function that returns a signed URL to the agent.
 */
import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { ElevenLabsClient } from 'elevenlabs';

const GetElevenLabsSignedUrlOutputSchema = z.object({
  url: z.string().describe('The signed URL for the ElevenLabs agent conversation.'),
});

export type GetElevenLabsSignedUrlOutput = z.infer<typeof GetElevenLabsSignedUrlOutputSchema>;

export async function getElevenLabsSignedUrl(): Promise<GetElevenLabsSignedUrlOutput> {
  return await getElevenLabsSignedUrlFlow();
}

const getElevenLabsSignedUrlFlow = ai.defineFlow(
  {
    name: 'getElevenLabsSignedUrlFlow',
    inputSchema: z.void(),
    outputSchema: GetElevenLabsSignedUrlOutputSchema,
  },
  async () => {
    if (!process.env.ELEVENLABS_API_KEY) {
      throw new Error('ELEVENLABS_API_KEY environment variable not set.');
    }
    const elevenlabs = new ElevenLabsClient({
        apiKey: process.env.ELEVENLABS_API_KEY,
    });
    const { url } = await elevenlabs.agents.getSignedUrl();
    return { url };
  }
);
