
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GetElevenLabsSignedUrlInputSchema = z.object({
    agentId: z.string(),
});
export type GetElevenLabsSignedUrlInput = z.infer<typeof GetElevenLabsSignedUrlInputSchema>;

const GetElevenLabsSignedUrlOutputSchema = z.object({
  url: z.string().describe('The signed URL for the ElevenLabs agent conversation.'),
});
export type GetElevenLabsSignedUrlOutput = z.infer<typeof GetElevenLabsSignedUrlOutputSchema>;

export async function getElevenLabsSignedUrl(input: GetElevenLabsSignedUrlInput): Promise<GetElevenLabsSignedUrlOutput> {
  return await getElevenLabsSignedUrlFlow(input);
}

const getElevenLabsSignedUrlFlow = ai.defineFlow(
  {
    name: 'getElevenLabsSignedUrlFlow',
    inputSchema: GetElevenLabsSignedUrlInputSchema,
    outputSchema: GetElevenLabsSignedUrlOutputSchema,
  },
  async ({ agentId }) => {
    // Return the static URL directly for stability.
    const staticUrl = `https://elevenlabs.io/app/talk-to?agent_id=${agentId}`;
    return { url: staticUrl };
  }
);
