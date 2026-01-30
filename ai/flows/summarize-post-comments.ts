'use server';
/**
 * @fileOverview Summarizes community advice within a post and its comments.
 *
 * - summarizePostComments - A function that takes the original post and all its comments and generates a concise, curated summary of the advice.
 * - SummarizePostCommentsInput - The input type for the summarizePostComments function.
 * - SummarizePostCommentsOutput - The return type for the summarizePostComments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePostCommentsInputSchema = z.object({
  post: z.string().describe('The original post text.'),
  comments: z.array(z.string()).describe('An array of comment strings for the post.'),
});
export type SummarizePostCommentsInput = z.infer<typeof SummarizePostCommentsInputSchema>;

const SummarizePostCommentsOutputSchema = z.object({
  summary: z.string().describe('A concise, curated summary of the advice from the post and comments.'),
});
export type SummarizePostCommentsOutput = z.infer<typeof SummarizePostCommentsOutputSchema>;

export async function summarizePostComments(input: SummarizePostCommentsInput): Promise<SummarizePostCommentsOutput> {
  return summarizePostCommentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePostCommentsPrompt',
  input: {schema: SummarizePostCommentsInputSchema},
  output: {schema: SummarizePostCommentsOutputSchema},
  prompt: `You are an AI assistant that summarizes community advice from a social media post and its comments.

  Original Post: {{{post}}}

  Comments:
  {{#each comments}}
  - {{{this}}}
  {{/each}}

  Please provide a concise and curated summary of the advice shared in the post and comments. Focus on actionable insights and key recommendations for the farmer.`,
});

const summarizePostCommentsFlow = ai.defineFlow(
  {
    name: 'summarizePostCommentsFlow',
    inputSchema: SummarizePostCommentsInputSchema,
    outputSchema: SummarizePostCommentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
