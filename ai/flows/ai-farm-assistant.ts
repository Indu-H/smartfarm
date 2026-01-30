'use server';

/**
 * @fileOverview A farm assistant AI agent that provides contextual answers to farming-related questions, leveraging conversation history.
 *
 * - aiFarmAssistant - A function that handles the farm assistant chat process.
 * - AiFarmAssistantInput - The input type for the aiFarmAssistant function.
 * - AiFarmAssistantOutput - The return type for the aiFarmAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiFarmAssistantInputSchema = z.object({
  question: z.string().describe('The user\'s question about farming.'),
  chatHistory: z
    .array(z.object({role: z.enum(['user', 'assistant']), content: z.string()}))
    .optional()
    .describe('The chat history between the user and the assistant.'),
});
export type AiFarmAssistantInput = z.infer<typeof AiFarmAssistantInputSchema>;

const AiFarmAssistantOutputSchema = z.object({
  answer: z.string().describe('The AI assistant\'s answer to the question.'),
});
export type AiFarmAssistantOutput = z.infer<typeof AiFarmAssistantOutputSchema>;

export async function aiFarmAssistant(input: AiFarmAssistantInput): Promise<AiFarmAssistantOutput> {
  return aiFarmAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiFarmAssistantPrompt',
  input: {schema: AiFarmAssistantInputSchema},
  output: {schema: AiFarmAssistantOutputSchema},
  prompt: `You are a helpful AI assistant for farmers. Answer the user's question based on the provided context.

  {{#if chatHistory}}
  This is the conversation history:
  {{#each chatHistory}}
  - {{role}}: {{content}}
  {{/each}}
  {{/if}}

  This is the user's new question: {{{question}}}
  `,
});


const aiFarmAssistantFlow = ai.defineFlow(
  {
    name: 'aiFarmAssistantFlow',
    inputSchema: AiFarmAssistantInputSchema,
    outputSchema: AiFarmAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
