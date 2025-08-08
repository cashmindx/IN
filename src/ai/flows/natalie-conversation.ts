// A Genkit flow that interacts with the ElevenLabs conversational AI "Natalie",
// with a fallback to a standard text-to-speech service if the conversational
// API fails.

'use server';

/**
 * @fileOverview A conversational flow that allows interaction with an ElevenLabs agent.
 *
 * - `natalieConversation` - A function that sends a prompt to the agent and gets a response.
 * - `NatalieConversationInput` - The input type for the function.
 * - `NatalieConversationOutput` - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { ElevenLabsClient } from 'elevenlabs';

// Define the input schema for the flow
const NatalieConversationInputSchema = z.object({
  prompt: z.string().describe('The user prompt to send to Natalie.'),
});
export type NatalieConversationInput = z.infer<typeof NatalieConversationInputSchema>;

// Define the output schema for the flow
const NatalieConversationOutputSchema = z.object({
  text: z.string().describe('The text response from the agent.'),
  audioUrl: z
    .string()
    .describe('A data URI for the audio response.'),
});
export type NatalieConversationOutput = z.infer<typeof NatalieConversationOutputSchema>;

// Exported wrapper function to call the Genkit flow
export async function natalieConversation(
  input: NatalieConversationInput
): Promise<NatalieConversationOutput> {
  return natalieConversationFlow(input);
}

const natalieConversationFlow = ai.defineFlow(
  {
    name: 'natalieConversationFlow',
    inputSchema: NatalieConversationInputSchema,
    outputSchema: NatalieConversationOutputSchema,
  },
  async ({ prompt }) => {
    // Ensure API keys and IDs are set in environment variables
    if (
      !process.env.ELEVENLABS_API_KEY ||
      !process.env.ELEVENLABS_AGENT_ID ||
      !process.env.ELEVENLABS_VOICE_ID
    ) {
      throw new Error('Missing ElevenLabs environment variables.');
    }

    const client = new ElevenLabsClient({
      apiKey: process.env.ELEVENLABS_API_KEY,
    });

    let textResponse = '';
    let audioBuffer: Buffer | null = null;
    let audioMimeType = 'audio/mpeg';

    try {
      // Primary method: Use the conversational AI endpoint
      const audioStream = await client.conversation.chat({
        agentId: process.env.ELEVENLABS_AGENT_ID,
        voiceId: process.env.ELEVENLABS_VOICE_ID,
        text: prompt,
      });

      const chunks: Buffer[] = [];
      for await (const chunk of audioStream) {
        if (chunk.text) {
          textResponse += chunk.text;
        }
        if (chunk.audio) {
          chunks.push(chunk.audio);
        }
      }
      audioBuffer = Buffer.concat(chunks);
      
    } catch (error) {
      console.warn('Conversational API failed, falling back to text-to-speech:', error);
      
      // Fallback method: Use standard text-to-speech
      try {
        // First, get a text response from a standard LLM
        const llmResponse = await ai.generate({
          prompt: `You are Natalie, a helpful business consultant. A user said: "${prompt}". Respond helpfully and concisely.`
        });
        textResponse = llmResponse.text;

        // Then, convert that text to speech
        const audioStream = await client.generate({
          voice: process.env.ELEVENLABS_VOICE_ID,
          text: textResponse,
          model_id: 'eleven_turbo_v2',
        });
        
        const chunks: Buffer[] = [];
        for await (const chunk of audioStream) {
          chunks.push(chunk);
        }
        audioBuffer = Buffer.concat(chunks);

      } catch (fallbackError) {
        console.error('Fallback text-to-speech also failed:', fallbackError);
        throw new Error('Both conversational AI and fallback TTS failed.');
      }
    }
    
    if (!audioBuffer) {
        throw new Error('Failed to generate audio.');
    }

    // Convert the audio buffer to a base64 data URI
    const audioUrl = `data:${audioMimeType};base64,${audioBuffer.toString('base64')}`;
    
    return {
      text: textResponse || 'I am sorry, I could not generate a text response.',
      audioUrl: audioUrl,
    };
  }
);
