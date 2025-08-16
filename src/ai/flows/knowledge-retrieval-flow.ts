
'use server';
/**
 * @fileOverview A flow that leverages a Pinecone knowledge base to answer user queries.
 *
 * - `answerWithKnowledge` - A function that answers a user's question using context from Pinecone.
 * - `KnowledgeInput` - The input type for the `answerWithKnowledge` function.
 * - `KnowledgeOutput` - The output type for the `answerWithKnowledge` function.
 */

import { ai } from '@/ai/genkit';
import { findSimilar } from '@/ai/services/pinecone';
import { z } from 'genkit';

export const KnowledgeInputSchema = z.object({
  question: z.string().describe('The user’s question.'),
});
export type KnowledgeInput = z.infer<typeof KnowledgeInputSchema>;

export const KnowledgeOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer based on retrieved knowledge.'),
});
export type KnowledgeOutput = z.infer<typeof KnowledgeOutputSchema>;

const knowledgeAgentPrompt = ai.definePrompt({
    name: 'knowledgeAgentPrompt',
    input: { schema: z.object({
        question: z.string(),
        context: z.array(z.string()),
    })},
    output: { schema: KnowledgeOutputSchema },
    prompt: `You are Natalie, a business consultant. Answer the user's question based on the provided context.

    If the context doesn't contain the answer, state that you don't have enough information.

    Context:
    {{#each context}}
    - {{{this}}}
    {{/each}}

    Question: {{{question}}}

    Answer:`,
});


export const answerWithKnowledgeFlow = ai.defineFlow(
  {
    name: 'answerWithKnowledgeFlow',
    inputSchema: KnowledgeInputSchema,
    outputSchema: KnowledgeOutputSchema,
  },
  async (input) => {
    // 1. Find documents in Pinecone similar to the user's question.
    const context = await findSimilar(input.question, 3);

    // 2. Call the LLM with the user's question and the retrieved context.
    const { output } = await knowledgeAgentPrompt({
      question: input.question,
      context,
    });
    
    if(!output) {
      throw new Error("Flow failed to generate an answer.");
    }

    return output;
  }
);

export async function answerWithKnowledge(input: KnowledgeInput): Promise<KnowledgeOutput> {
    return answerWithKnowledgeFlow(input);
}
