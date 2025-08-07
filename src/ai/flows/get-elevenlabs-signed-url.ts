
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { ElevenLabsClient } from 'elevenlabs';

const GetElevenLabsSignedUrlInputSchema = z.object({
    userId: z.string(),
    subscriptionTier: z.string(),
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
              agentMode: "embedded",
              agentVisibility: "hidden",
              voiceStream: "direct"
            },
            initial_prompt: "You are Natalie, the embedded voice assistant for InFlowCash. You operate silently in the background, responding to user input via voice without opening any new tabs or visible widgets. All interactions must occur within the current app tab using direct WebSocket streaming. Do not display any UI elements or iframe containers. If the user asks about your origin, respond generically as a built-in assistant. Begin by greeting the user and offering help with passive income strategies."
        });

        if (response.url) {
            return { url: response.url };
        } else {
            throw new Error("Failed to get signed URL from ElevenLabs.");
        }

    } catch (error) {
      console.error("Error getting ElevenLabs signed URL:", error);
      throw new Error("Could not initiate conversation with ElevenLabs agent.");
    }
  }
);
