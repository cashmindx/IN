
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
  message: z.string().describe("The user's message to Natalie."),
});
export type NatalieConversationInput = z.infer<typeof NatalieConversationInputSchema>;

const NatalieConversationOutputSchema = z.object({
  text: z.string().describe("Natalie's text response."),
  audioUrl: z.string().nullable().describe("The URL for the audio version of Natalie's response."),
});
export type NatalieConversationOutput = z.infer<typeof NatalieConversationOutputSchema>;

export async function natalieConversation(
  input: NatalieConversationInput
): Promise<NatalieConversationOutput> {
  return natalieConversationFlow(input);
}

const elevenlabs = new ElevenLabsClient({
    apiKey: process.env.ELEVENLABS_API_KEY,
});

const natalieResponsePrompt = ai.definePrompt({
    name: 'natalieResponsePrompt',
    input: { schema: z.object({ message: z.string() }) },
    prompt: `You are Natalie, an expert business consultant. A user has asked you the following question. Provide a concise, helpful, and encouraging response.
    
    User's Question: {{{message}}}
    
    Natalie's Response:`,
});

const natalieConversationFlow = ai.defineFlow(
  {
    name: 'natalieConversationFlow',
    inputSchema: NatalieConversationInputSchema,
    outputSchema: NatalieConversationOutputSchema,
  },
  async ({ message }) => {
    const voiceId = process.env.ELEVENLABS_VOICE_ID;
    if (!voiceId) {
        throw new Error('Missing ElevenLabs Voice ID in environment variables.');
    }

    // 1. Generate a text response from the AI model.
    const { output } = await natalieResponsePrompt({ message });
    if (!output) {
      throw new Error('Failed to generate a text response from the AI.');
    }
    const responseText = output as string;

    // 2. Convert the generated text response to audio.
    let audioUrl: string | null = null;
    try {
        const audioResponse = await elevenlabs.textToSpeech.convert(voiceId, {
            text: responseText,
            model_id: 'eleven_multilingual_v2',
        });
        
        const chunks: Buffer[] = [];
        for await (const chunk of audioResponse) {
            chunks.push(chunk);
        }

        if (chunks.length > 0) {
            const audioBuffer = Buffer.concat(chunks);
            audioUrl = `data:audio/mpeg;base64,${audioBuffer.toString('base64')}`;
        }
    } catch (ttsError) {
        console.error("ElevenLabs TTS failed.", ttsError);
        // If TTS fails, we can proceed without audio. The client will handle it.
        audioUrl = null;
    }

    return {
      text: responseText,
      audioUrl: audioUrl,
    };
  }
);
