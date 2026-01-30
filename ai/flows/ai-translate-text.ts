'use server';
/**
 * @fileOverview Translates text to a specified target language.
 *
 * - aiTranslateText - A function that handles the text translation.
 * - AiTranslateTextInput - The input type for the aiTranslateText function.
 * - AiTranslateTextOutput - The return type for the aiTranslateText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTranslateTextInputSchema = z.object({
  title: z.string().describe('The title to be translated.'),
  summary: z.string().describe('The summary to be translated.'),
  recommendations: z.string().describe('The recommendations to be translated.'),
  targetLanguage: z
    .string()
    .describe(
      'The target language to translate the text into (e.g., "Spanish", "French", "Hindi").'
    ),
});
export type AiTranslateTextInput = z.infer<typeof AiTranslateTextInputSchema>;

const AiTranslateTextOutputSchema = z.object({
  title: z.string().describe('The translated title.'),
  summary: z.string().describe('The translated summary.'),
  recommendations: z.string().describe('The translated recommendations.'),
});
export type AiTranslateTextOutput = z.infer<typeof AiTranslateTextOutputSchema>;

export async function aiTranslateText(
  input: AiTranslateTextInput
): Promise<AiTranslateTextOutput> {
  return translateTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateTextPrompt',
  input: {schema: AiTranslateTextInputSchema},
  output: {schema: AiTranslateTextOutputSchema},
  prompt: `You are a translation expert. Translate the following sections of a report into the specified target language.

Target Language: {{{targetLanguage}}}

Original Title:
{{{title}}}

Original Summary:
{{{summary}}}

Original Recommendations:
{{{recommendations}}}

Return a JSON object with the translated "title", "summary", and "recommendations".`,
});

const translateTextFlow = ai.defineFlow(
  {
    name: 'translateTextFlow',
    inputSchema: AiTranslateTextInputSchema,
    outputSchema: AiTranslateTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
