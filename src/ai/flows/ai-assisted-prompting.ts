// A Genkit flow that assists Natalie by suggesting conversation prompts for interacting with users.

'use server';

/**
 * @fileOverview Provides AI-assisted conversation prompts for Natalie to use while consulting with users.
 *
 * - `getAiAssistedPrompt` -  A function that generates conversation prompts for Natalie.
 * - `AiAssistedPromptInput` - The input type for the `getAiAssistedPrompt` function.
 * - `AiAssistedPromptOutput` - The output type for the `getAiAssistedPrompt` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { textToSpeech } from './text-to-speech';

const AiAssistedPromptInputSchema = z.object({
  userInput: z
    .string()
    .describe('The latest input from the user in the conversation.'),
  currentConversation: z
    .string()
    .describe('The current conversation history between Natalie and the user.'),
});
export type AiAssistedPromptInput = z.infer<typeof AiAssistedPromptInputSchema>;

const AiAssistedPromptOutputSchema = z.object({
  suggestedPrompt: z
    .string()
    .describe('A suggested prompt for Natalie to continue the conversation.'),
  audio: z.string().optional().describe('The base64 encoded audio of the suggested prompt.'),
});
export type AiAssistedPromptOutput = z.infer<typeof AiAssistedPromptOutputSchema>;

export async function getAiAssistedPrompt(
  input: AiAssistedPromptInput
): Promise<AiAssistedPromptOutput> {
  return aiAssistedPromptFlow(input);
}

const aiAssistedPromptPrompt = ai.definePrompt({
  name: 'aiAssistedPromptPrompt',
  input: {schema: AiAssistedPromptInputSchema},
  output: {schema: z.object({
    suggestedPrompt: z
      .string()
      .describe('A suggested prompt for Natalie to continue the conversation.'),
  })},
  prompt: `You are assisting Natalie, a business consultant, in her conversation with a client.

  Given the user's last input and the current conversation history, suggest a single, concise prompt for Natalie to continue the conversation and provide expert advice.

  User's Input: {{{userInput}}}
  Conversation History: {{{currentConversation}}}

  Suggested Prompt:`,
});

const aiAssistedPromptFlow = ai.defineFlow(
  {
    name: 'aiAssistedPromptFlow',
    inputSchema: AiAssistedPromptInputSchema,
    outputSchema: AiAssistedPromptOutputSchema,
  },
  async input => {
    const {output} = await aiAssistedPromptPrompt(input);
    if(!output) {
        throw new Error('No output from prompt');
    }
    const {suggestedPrompt} = output;
    const {media} = await textToSpeech(suggestedPrompt);
    return {
        suggestedPrompt,
        audio: media,
    };
  }
);
