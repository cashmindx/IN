
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { ElevenLabsClient } from 'elevenlabs';

const GetElevenLabsSignedUrlInputSchema = z.object({
    userId: z.string(),
    subscriptionTier: z.string(),
    preferredTone: z.string(),
    goal: z.string(),
});
export type GetElevenLabsSignedUrlInput = z.infer<typeof GetElevenLabsSignedUrlInputSchema>;

const GetElevenLabsSignedUrlOutputSchema = z.object({
  url: z.string().describe('The URL for the ElevenLabs agent conversation.'),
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
  async (input) => {
    if (!process.env.ELEVENLABS_API_KEY) {
        throw new Error("ELEVENLABS_API_KEY is not set in the environment.");
    }

    const elevenlabs = new ElevenLabsClient({
        apiKey: process.env.ELEVENLABS_API_KEY,
    });

    const agentId = 'agent_9601k1vj4ffqf6dafbzgk46e5yqe';

    try {
        const response = await elevenlabs.agents.getConversation(agentId, {
            type: "conversation_initiation_client_data",
            dynamic_variables: {
              userId: input.userId,
              subscriptionTier: input.subscriptionTier,
              preferredTone: input.preferredTone,
              goal: input.goal,
            },
            initial_prompt: "You are Natalie, a voice assistant for InFlowCash. Greet the user by name and offer help with passive income strategies or financial tools. Keep responses short, friendly, and clear. Avoid using any iframe-based UI or redirect logic. All interactions must happen via WebSocket or direct voice stream. If the user is on a Pro plan, highlight advanced features. End with a helpful question."
        });

        if (response.url) {
            return { url: response.url };
        } else {
            throw new Error("Failed to get signed URL from ElevenLabs.");
        }

    } catch (error) {
      console.error("Error getting ElevenLabs signed URL:", error);
      // Fallback to static URL in case of API error
      const staticUrl = `https://elevenlabs.io/app/talk-to?agent_id=${agentId}`;
      return { url: staticUrl };
    }
  }
);
