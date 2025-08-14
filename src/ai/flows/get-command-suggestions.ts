// A Genkit flow that suggests commands for the user to interact with Natalie.

'use server';

/**
 * @fileOverview Provides command suggestions for users to interact with Natalie.
 *
 * - `getCommandSuggestions` -  A function that generates command suggestions for the user.
 * - `CommandSuggestionsInput` - The input type for the `getCommandSuggestions` function.
 * - `CommandSuggestionsOutput` - The output type for the `getCommandSuggestions` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CommandSuggestionsInputSchema = z.object({
  currentConversation: z
    .string()
    .describe('The current conversation history between Natalie and the user.'),
});
export type CommandSuggestionsInput = z.infer<typeof CommandSuggestionsInputSchema>;

const CommandSuggestionsOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of 3-4 suggested commands for the user.'),
});
export type CommandSuggestionsOutput = z.infer<typeof CommandSuggestionsOutputSchema>;

export async function getCommandSuggestions(
  input: CommandSuggestionsInput
): Promise<CommandSuggestionsOutput> {
  return commandSuggestionsFlow(input);
}

const commandSuggestionsPrompt = ai.definePrompt({
  name: 'commandSuggestionsPrompt',
  input: {schema: CommandSuggestionsInputSchema},
  prompt: `You are an AI assistant for a business consultant named Natalie. 
  
  Based on the current conversation, suggest 3-4 short, command-like prompts for the user to continue the conversation. The commands should be actionable and relevant to business strategy.

  Examples:
  - "Analyze my business plan."
  - "Suggest marketing strategies."
  - "Help me find my target audience."
  - "How can I increase revenue?"

  Conversation History: {{{currentConversation}}}
  
  Return your output as a simple comma-separated list of strings. For example: "Analyze my business plan,Suggest marketing strategies,Help me find my target audience"`,
});

const commandSuggestionsFlow = ai.defineFlow(
  {
    name: 'commandSuggestionsFlow',
    inputSchema: CommandSuggestionsInputSchema,
    outputSchema: CommandSuggestionsOutputSchema,
  },
  async input => {
    const response = await commandSuggestionsPrompt(input);
    const textResponse = response.text;
    
    if (!textResponse) {
      return {suggestions: []};
    }
    
    const suggestions = textResponse.split(',').map(s => s.trim()).filter(s => s.length > 0);
    
    return { suggestions };
  }
);
