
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
    const agentId = process.env.ELEVENLABS_AGENT_ID;
    const voiceId = process.env.ELEVENLABS_VOICE_ID;

    if (!agentId || !voiceId) {
        throw new Error('Missing ElevenLabs Agent ID or Voice ID in environment variables.');
    }

    let responseText = '';
    let audioUrl: string | null = null;

    try {
      const responseStream = await elevenlabs.conversation.sendMessage(agentId, {
        message: message,
        voiceId: voiceId,
        model: 'eleven_multilingual_v2',
      });
      
      const chunks: Buffer[] = [];
      for await (const chunk of responseStream) {
        if (chunk.text) {
          responseText += chunk.text;
        }
        if (chunk.audio) {
          chunks.push(chunk.audio as Buffer);
        }
      }

      if (chunks.length > 0) {
        const audioBuffer = Buffer.concat(chunks);
        audioUrl = `data:audio/mpeg;base64,${audioBuffer.toString('base64')}`;
      }

    } catch (error) {
        console.error("ElevenLabs conversational API failed. Falling back to text-only.", error);
        
        const fallbackPrompt = ai.definePrompt({
            name: 'natalieFallbackPrompt',
            input: { schema: z.object({ message: z.string() }) },
            output: { schema: z.object({ text: z.string() }) },
            prompt: `You are Natalie, a sharp, insightful, and friendly business consultant.
            A user is asking for your advice. Provide a helpful and concise response to their message.
            User's Message: {{{message}}}
            Natalie's Response:`,
        });

        const { output } = await fallbackPrompt({ message });
        if (!output) {
            throw new Error('Fallback text generation failed.');
        }
        responseText = output.text;
        
        // Also generate audio for the fallback text
        try {
            const audioResponse = await elevenlabs.textToSpeech.convert(voiceId, {
                text: responseText,
                model_id: 'eleven_multilingual_v2',
            });
            const chunks: Buffer[] = [];
            for await (const chunk of audioResponse) {
                chunks.push(chunk);
            }
            const audioBuffer = Buffer.concat(chunks);
            audioUrl = `data:audio/mpeg;base64,${audioBuffer.toString('base64')}`;
        } catch (ttsError) {
            console.error("ElevenLabs TTS fallback also failed.", ttsError);
            audioUrl = null; // Ensure audioUrl is null if TTS fails
        }
    }

    if (!responseText) {
        throw new Error('Failed to generate any response.');
    }

    return {
      text: responseText,
      audioUrl: audioUrl,
    };
  }
);
