
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import axios from 'axios';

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
    if (!process.env.ELEVENLABS_API_KEY) {
        throw new Error("ELEVENLABS_API_KEY is not set in the environment.");
    }

    try {
        const response = await axios.post(
            'https://api.elevenlabs.io/v1/convai/generate-signed-url',
            { agent_id: agentId },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.ELEVENLABS_API_KEY}`,
                    'Content-Type': 'application/json',
                },
            }
        );

        const signedUrl = response.data?.signed_url;
        if (!signedUrl) {
            throw new Error("No signed URL returned from ElevenLabs API.");
        }

        return { url: signedUrl };

    } catch (error: any) {
      console.error("Error generating signed URL from ElevenLabs:", error.response?.data || error.message);
      throw new Error("Could not generate signed URL for ElevenLabs agent.");
    }
  }
);
