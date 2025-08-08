'use server';

/**
 * @fileOverview A conversational flow that interacts with the ElevenLabs API.
 * - natalieConversation - A function that handles a turn in the conversation with Natalie.
 * - NatalieConversationInput - The input type for the natalieConversation function.
 * - NatalieConversationOutput - The return type for the natalieConversation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { ElevenLabsClient } from 'elevenlabs';

const NatalieConversationInputSchema = z.object({
  userInput: z.string().describe('The latest input from the user in the conversation.'),
  currentConversation: z.string().describe('The current conversation history between Natalie and the user.'),
});
export type NatalieConversationInput = z.infer<typeof NatalieConversationInputSchema>;

const NatalieConversationOutputSchema = z.object({
  text: z.string().describe("Natalie's text response."),
  audioUrl: z.string().describe("URL to Natalie's audio response."),
});
export type NatalieConversationOutput = z.infer<typeof NatalieConversationOutputSchema>;

export async function natalieConversation(input: NatalieConversationInput): Promise<NatalieConversationOutput> {
  return natalieConversationFlow(input);
}

const natalieConversationFlow = ai.defineFlow(
  {
    name: 'natalieConversationFlow',
    inputSchema: NatalieConversationInputSchema,
    outputSchema: NatalieConversationOutputSchema,
  },
  async ({ userInput, currentConversation }) => {
    const apiKey = process.env.ELEVENLABS_API_KEY;
    if (!apiKey) {
      throw new Error('ELEVENLABS_API_KEY is not set in environment variables.');
    }
    const elevenlabs = new ElevenLabsClient({ apiKey });

    // Note: The ElevenLabs `sendMessage` method for conversational agents is not
    // available in the Node SDK as of the latest version. We will use two separate calls:
    // 1. Generate a text response using a Genkit prompt.
    // 2. Synthesize the text response to speech using ElevenLabs TTS.

    // 1. Generate text response
    const { output: textOutput } = await ai.generate({
      prompt: `You are Natalie, a friendly and professional business strategist for InFlowCash.
        Your goal is to provide helpful, concise, and actionable advice.
        Keep your responses conversational and to the point.
        Analyze the conversation history and the user's latest message to provide a relevant and helpful response.
        
        Conversation History:
        ${currentConversation}
        
        User's Input: ${userInput}
        
        Natalie's Response:`,
    });

    if (!textOutput) {
      throw new Error('Failed to generate text response.');
    }
    const responseText = textOutput as string;

    // 2. Synthesize audio
    const audio = await elevenlabs.generate({
      voice: 'Rachel', // A voice similar to a professional strategist
      model_id: 'eleven_multilingual_v2',
      text: responseText,
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
      }
    });

    // The SDK returns a stream. We need to buffer it to create a data URL.
    const chunks = [];
    for await (const chunk of audio) {
      chunks.push(chunk);
    }
    const content = Buffer.concat(chunks);
    const audioUrl = `data:audio/mpeg;base64,${content.toString('base64')}`;

    return {
      text: responseText,
      audioUrl: audioUrl,
    };
  }
);
