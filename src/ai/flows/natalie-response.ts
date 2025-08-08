// A Genkit flow that generates Natalie's response in a conversation.
'use server';

/**
 * @fileOverview Generates a conversational response from Natalie.
 *
 * - `natalieResponse` -  A function that generates a text response.
 * - `NatalieResponseInput` - The input type for the `natalieResponse` function.
 * - `NatalieResponseOutput` - The output type for the `natalieResponse` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NatalieResponseInputSchema = z.object({
  userInput: z
    .string()
    .describe('The latest input from the user in the conversation.'),
  currentConversation: z
    .string()
    .describe('The current conversation history between Natalie and the user.'),
});
export type NatalieResponseInput = z.infer<typeof NatalieResponseInputSchema>;

const NatalieResponseOutputSchema = z.object({
  response: z
    .string()
    .describe("Natalie's response to the user."),
});
export type NatalieResponseOutput = z.infer<typeof NatalieResponseOutputSchema>;

export async function natalieResponse(
  input: NatalieResponseInput
): Promise<NatalieResponseOutput> {
  return natalieResponseFlow(input);
}

const natalieResponsePrompt = ai.definePrompt({
  name: 'natalieResponsePrompt',
  input: {schema: NatalieResponseInputSchema},
  output: {schema: NatalieResponseOutputSchema},
  prompt: `You are Natalie, a friendly and professional business strategist for InFlowCash.
Your goal is to provide helpful, concise, and actionable advice.
Keep your responses conversational and to the point.
Analyze the conversation history and the user's latest message to provide a relevant and helpful response.

Conversation History:
{{{currentConversation}}}

User's Input: {{{userInput}}}

Natalie's Response:`,
});

const natalieResponseFlow = ai.defineFlow(
  {
    name: 'natalieResponseFlow',
    inputSchema: NatalieResponseInputSchema,
    outputSchema: NatalieResponseOutputSchema,
  },
  async input => {
    const {output} = await natalieResponsePrompt(input);
    if (!output) {
      throw new Error('No output from prompt');
    }
    return {
      response: output.response,
    };
  }
);
