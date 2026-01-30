// src/ai/flows/ai-crop-recommendation.ts
'use server';

/**
 * @fileOverview Provides personalized crop recommendations based on location, soil type, and weather conditions.
 *
 * - aiCropRecommendation - A function that accepts location and past crops and returns crop recommendations.
 * - AiCropRecommendationInput - The input type for the aiCropRecommendation function.
 * - AiCropRecommendationOutput - The return type for the aiCropRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiCropRecommendationInputSchema = z.object({
  location: z.string().describe('The geographical location of the farm.'),
  pastCrops: z
    .string()
    .optional()
    .describe('A comma-separated list of crops previously grown on the farm.'),
});
export type AiCropRecommendationInput = z.infer<typeof AiCropRecommendationInputSchema>;

const AiCropRecommendationOutputSchema = z.object({
  cropRecommendations: z.array(
    z.object({
      crop: z.string().describe('The recommended crop.'),
      predictedYield: z.string().describe('The predicted yield for the crop.'),
      investmentCosts: z.string().describe('The estimated investment costs for the crop.'),
      successRate: z.string().describe('The predicted success rate for the crop.'),
      reasoning: z.string().describe('Explanation of why this crop is recommended'),
    })
  ).describe('An array of crop recommendations.'),
});
export type AiCropRecommendationOutput = z.infer<typeof AiCropRecommendationOutputSchema>;

export async function aiCropRecommendation(input: AiCropRecommendationInput): Promise<AiCropRecommendationOutput> {
  return aiCropRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCropRecommendationPrompt',
  input: {schema: AiCropRecommendationInputSchema},
  output: {schema: AiCropRecommendationOutputSchema},
  prompt: `You are an AI agricultural advisor. A farmer will provide their location and a list of crops they've previously grown. You will analyze the location to infer soil type and weather patterns, then return personalized crop recommendations with predicted yield, investment costs, and success rates. For each crop provide reasoning for why it is recommended.

Location: {{{location}}}
Past Crops: {{{pastCrops}}}

Provide the response as an array of JSON objects. Follow this schema: { crop: string, predictedYield: string, investmentCosts: string, successRate: string, reasoning: string }. Limit the number of crops to 3.
`,
});

const aiCropRecommendationFlow = ai.defineFlow(
  {
    name: 'aiCropRecommendationFlow',
    inputSchema: AiCropRecommendationInputSchema,
    outputSchema: AiCropRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
