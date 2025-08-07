'use server';

/**
 * @fileOverview Provides a URL for the ElevenLabs agent conversation.
 *
 * - `getElevenLabsSignedUrl` - A function that returns a URL to the agent.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetElevenLabsSignedUrlOutputSchema = z.object({
  url: z.string().describe('The URL for the ElevenLabs agent conversation.'),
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
    // This is a stable, public URL to the agent page.
    const agentUrl = "https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe&conversation_signature=cvtkn_3901k1vkk1k9fmwbfz753qn06rnd";
    return { url: agentUrl };
  }
);
