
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

    // 1. Generate the text response from the LLM
    const textPrompt = ai.definePrompt({
        name: 'natalieTextPrompt',
        input: { schema: z.object({ message: z.string() }) },
        output: { schema: z.object({ text: z.string() }) },
        prompt: `You are Natalie, a sharp, insightful, and friendly business consultant.
        A user is asking for your advice. Provide a helpful and concise response to their message.
        User's Message: {{{message}}}
        Natalie's Response:`,
    });

    const { output: textOutput } = await textPrompt({ message });
    if (!textOutput?.text) {
        throw new Error('Failed to generate a text response.');
    }
    const responseText = textOutput.text;
    
    // 2. Convert the generated text to audio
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
