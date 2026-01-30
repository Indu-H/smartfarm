'use server';
/**
 * @fileOverview Generates a detailed, step-by-step farming guide for a given crop.
 *
 * - aiGenerateGuide - A function that generates the farming guide.
 * - AiGenerateGuideInput - The input type for the function.
 * - AiGenerateGuideOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiGenerateGuideInputSchema = z.object({
  crop: z.string().describe('The name of the crop, vegetable, or fruit to generate a guide for.'),
});
export type AiGenerateGuideInput = z.infer<typeof AiGenerateGuideInputSchema>;

const AiGenerateGuideOutputSchema = z.object({
  crop: z.string().describe('The name of the crop.'),
  description: z.string().describe('A brief, engaging description of the cultivation process for this crop.'),
  timeline: z.array(
    z.object({
      name: z.string().describe('The name of the cultivation step (e.g., "Sowing", "Germination", "Harvesting"). Include a suggested timeframe.'),
      description: z.string().describe('A detailed paragraph explaining what happens in this step and what the farmer needs to do.'),
      imageHint: z.string().describe('Two or three keywords for finding a representative stock photo for this step (e.g., "planting seeds", "tomato sprout").'),
    })
  ).describe('An array of 5-6 sequential steps for cultivating the crop from start to finish.'),
});
export type AiGenerateGuideOutput = z.infer<typeof AiGenerateGuideOutputSchema>;


export async function aiGenerateGuide(
  input: AiGenerateGuideInput
): Promise<AiGenerateGuideOutput> {
  return aiGenerateGuideFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiGenerateGuidePrompt',
  input: {schema: AiGenerateGuideInputSchema},
  output: {schema: AiGenerateGuideOutputSchema},
  prompt: `You are an expert agriculturalist and writer, skilled at creating clear, encouraging, and detailed farming guides for beginners.

Generate a comprehensive farming guide for the following crop: {{{crop}}}.

The guide should have a short, engaging description and a timeline of 5-6 key cultivation steps.

For each step in the timeline, provide:
1.  A clear 'name' for the stage, including a typical timeframe (e.g., "Sowing (Weeks 1-2)").
2.  A detailed 'description' of what to do and what to expect during that stage.
3.  A short 'imageHint' consisting of two or three descriptive keywords that could be used to find a stock photo illustrating that specific stage. For example, for a step about planting, a good hint would be "planting seeds". For a step about young plants, "lettuce sprout".

Return the entire guide as a single, structured JSON object.`,
});

const aiGenerateGuideFlow = ai.defineFlow(
  {
    name: 'aiGenerateGuideFlow',
    inputSchema: AiGenerateGuideInputSchema,
    outputSchema: AiGenerateGuideOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    // Ensure the output crop name matches the input, as the model can sometimes change it
    if (output) {
      output.crop = input.crop;
    }
    return output!;
  }
);
