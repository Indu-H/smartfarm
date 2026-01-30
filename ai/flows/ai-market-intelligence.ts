'use server';
/**
 * @fileOverview Provides market intelligence for a specific crop.
 *
 * - aiMarketIntelligence - A function that returns market data for a crop.
 * - AiMarketIntelligenceInput - The input type for the function.
 * - AiMarketIntelligenceOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiMarketIntelligenceInputSchema = z.object({
  crop: z.string().describe('The crop to get market intelligence for.'),
  location: z.string().describe('The location to get market intelligence for.'),
});
export type AiMarketIntelligenceInput = z.infer<typeof AiMarketIntelligenceInputSchema>;

const AiMarketIntelligenceOutputSchema = z.object({
    currentPrice: z.string().describe('The average current market price for the crop in the specified location.'),
    priceTrend: z.enum(['up', 'down', 'stable']).describe('The recent price trend for the crop.'),
    demandForecast: z.string().describe('A brief forecast of market demand for the crop.'),
    sellingAdvice: z.string().describe('AI-powered advice on the best time and strategy to sell the crop.'),
});
export type AiMarketIntelligenceOutput = z.infer<typeof AiMarketIntelligenceOutputSchema>;

export async function aiMarketIntelligence(
  input: AiMarketIntelligenceInput
): Promise<AiMarketIntelligenceOutput> {
  return aiMarketIntelligenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiMarketIntelligencePrompt',
  input: {schema: AiMarketIntelligenceInputSchema},
  output: {schema: AiMarketIntelligenceOutputSchema},
  prompt: `You are an expert agricultural market analyst. For the given crop and location, provide a concise market intelligence report.

Crop: {{{crop}}}
Location: {{{location}}}

Your report must include the current average market price, the recent price trend (up, down, or stable), a demand forecast, and actionable advice on when and how to sell.`,
});

const aiMarketIntelligenceFlow = ai.defineFlow(
  {
    name: 'aiMarketIntelligenceFlow',
    inputSchema: AiMarketIntelligenceInputSchema,
    outputSchema: AiMarketIntelligenceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
