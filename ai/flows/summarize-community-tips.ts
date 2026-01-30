// Summarizes community tips for specific crops.

'use server';

/**
 * @fileOverview Summarizes community tips for specific crops.
 *
 * - summarizeCommunityTips - A function that summarizes community tips for a given crop.
 * - SummarizeCommunityTipsInput - The input type for the summarizeCommunityTips function.
 * - SummarizeCommunityTipsOutput - The return type for the summarizeCommunityTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCommunityTipsInputSchema = z.object({
  crop: z.string().describe('The crop to summarize community tips for.'),
  communityTips: z
    .string()
    .describe(
      'A string containing all community tips for the specified crop.'
    ),
});
export type SummarizeCommunityTipsInput = z.infer<
  typeof SummarizeCommunityTipsInputSchema
>;

const SummarizeCommunityTipsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the community tips for the specified crop.'
    ),
});
export type SummarizeCommunityTipsOutput = z.infer<
  typeof SummarizeCommunityTipsOutputSchema
>;

export async function summarizeCommunityTips(
  input: SummarizeCommunityTipsInput
): Promise<SummarizeCommunityTipsOutput> {
  return summarizeCommunityTipsFlow(input);
}

const summarizeCommunityTipsPrompt = ai.definePrompt({
  name: 'summarizeCommunityTipsPrompt',
  input: {
    schema: SummarizeCommunityTipsInputSchema,
  },
  output: {
    schema: SummarizeCommunityTipsOutputSchema,
  },
  prompt: `You are an AI assistant specializing in summarizing farming tips from a community forum for a specific crop.

  Given the following crop and community tips, create a concise and actionable summary that farmers can use to improve their practices.

  Crop: {{{crop}}}
  Community Tips: {{{communityTips}}}

  Summary:`,
});

const summarizeCommunityTipsFlow = ai.defineFlow(
  {
    name: 'summarizeCommunityTipsFlow',
    inputSchema: SummarizeCommunityTipsInputSchema,
    outputSchema: SummarizeCommunityTipsOutputSchema,
  },
  async input => {
    const {output} = await summarizeCommunityTipsPrompt(input);
    return output!;
  }
);
