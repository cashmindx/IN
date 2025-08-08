
// A Genkit flow that simulates a conversation with Natalie, a business consultant.

'use server';

/**
 * @fileOverview A conversational flow that generates text and audio responses from Natalie.
 *
 * - `natalieConversation` - A function that handles a user's message and returns Natalie's response.
 * - `NatalieConversationInput` - The input type for the `natalieConversation` function.
 * - `NatalieConversationOutput` - The output type for the `natalieConversation` function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { ElevenLabsClient } from 'elevenlabs';

const NatalieConversationInputSchema = z.object({
  message: z.string().describe('The user\'s message to Natalie.'),
});
export type NatalieConversationInput = z.infer<typeof NatalieConversationInputSchema>;

const NatalieConversationOutputSchema = z.object({
  text: z.string().describe('Natalie\'s text response.'),
  audioUrl: z.string().nullable().describe('The URL for the audio version of Natalie\'s response.'),
});
export type NatalieConversationOutput = z.infer<typeof NatalieConversationOutputSchema>;

export async function natalieConversation(
  input: NatalieConversationInput
): Promise<NatalieConversationOutput> {
  return natalieConversationFlow(input);
}

const elevenlabs = new ElevenLabsClient();

const nataliePrompt = ai.definePrompt({
  name: 'nataliePrompt',
  input: { schema: NatalieConversationInputSchema },
  output: { schema: z.object({ text: z.string() }) },
  prompt: `You are Natalie, a sharp, insightful, and friendly business consultant.
  A user is asking for your advice. Provide a helpful and concise response to their message.

  User's Message: {{{message}}}

  Natalie's Response:`,
});

const natalieConversationFlow = ai.defineFlow(
  {
    name: 'natalieConversationFlow',
    inputSchema: NatalieConversationInputSchema,
    outputSchema: NatalieConversationOutputSchema,
  },
  async (input) => {
    const { output: textOutput } = await nataliePrompt(input);
    if (!textOutput) {
      throw new Error('Failed to generate a text response.');
    }

    try {
      const audio = await elevenlabs.textToSpeech({
        voice: "Rachel",
        text: textOutput.text,
      });

      // Convert the ReadableStream (audio) to a base64 data URI
      const chunks: Buffer[] = [];
      for await (const chunk of audio) {
        chunks.push(chunk as Buffer);
      }
      const audioBuffer = Buffer.concat(chunks);
      const audioUrl = `data:audio/mpeg;base64,${audioBuffer.toString('base64')}`;
      
      return {
        text: textOutput.text,
        audioUrl: audioUrl,
      };

    } catch (error) {
        console.error("ElevenLabs TTS failed, returning text only.", error);
        return {
            text: textOutput.text,
            audioUrl: null,
        }
    }
  }
);
