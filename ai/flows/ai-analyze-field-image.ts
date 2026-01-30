'use server';
/**
 * @fileOverview Analyzes a field image to provide a structured report with actionable recommendations.
 *
 * - analyzeFieldImage - A function that handles the field image analysis process.
 * - AnalyzeFieldImageInput - The input type for the analyzeFieldImage function.
 * - AnalyzeFieldImageOutput - The return type for the analyzeFieldImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeFieldImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a field, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  analysisType: z.enum(['Plant Health', 'Water Stress', 'Pest & Disease Detection']).describe('The type of analysis to perform on the field image.'),
});
export type AnalyzeFieldImageInput = z.infer<typeof AnalyzeFieldImageInputSchema>;

const AnalyzeFieldImageOutputSchema = z.object({
  title: z.string().describe('The title of the analysis report.'),
  summary: z.string().describe('A summary of the analysis results.'),
  recommendations: z.string().describe('Detailed, actionable recommendations based on the analysis.'),
});
export type AnalyzeFieldImageOutput = z.infer<typeof AnalyzeFieldImageOutputSchema>;

export async function analyzeFieldImage(input: AnalyzeFieldImageInput): Promise<AnalyzeFieldImageOutput> {
  return analyzeFieldImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeFieldImagePrompt',
  input: {schema: AnalyzeFieldImageInputSchema},
  output: {schema: AnalyzeFieldImageOutputSchema},
  prompt: `You are an expert agricultural consultant.

You will analyze the provided field image and provide a structured report based on the selected analysis type.

Analysis Type: {{{analysisType}}}

Image: {{media url=photoDataUri}}

Your report should include a title, a summary of the analysis results, and detailed, actionable recommendations for the farmer.

Ensure that the recommendations are specific and practical, taking into account the analysis type and the information gleaned from the image.
`,
});

const analyzeFieldImageFlow = ai.defineFlow(
  {
    name: 'analyzeFieldImageFlow',
    inputSchema: AnalyzeFieldImageInputSchema,
    outputSchema: AnalyzeFieldImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
