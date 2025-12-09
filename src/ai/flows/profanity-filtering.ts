'use server';

/**
 * @fileOverview Detects and filters profanity in chat messages.
 *
 * - filterProfanity - A function that filters profanity from a given text.
 * - FilterProfanityInput - The input type for the filterProfanity function.
 * - FilterProfanityOutput - The return type for the filterProfanity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FilterProfanityInputSchema = z.object({
  text: z.string().describe('The text to filter for profanity.'),
});
export type FilterProfanityInput = z.infer<typeof FilterProfanityInputSchema>;

const FilterProfanityOutputSchema = z.object({
  filteredText: z.string().describe('The text with profanity filtered out.'),
  isProfane: z.boolean().describe('Whether the input text contained profanity.'),
});
export type FilterProfanityOutput = z.infer<typeof FilterProfanityOutputSchema>;

export async function filterProfanity(input: FilterProfanityInput): Promise<FilterProfanityOutput> {
  return filterProfanityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'filterProfanityPrompt',
  input: {schema: FilterProfanityInputSchema},
  output: {schema: FilterProfanityOutputSchema},
  prompt: `You are a content moderation bot that filters profanity from user messages.
  Your goal is to identify and replace profane words with asterisks, while maintaining the original message structure.

  Input Text: {{{text}}}

  Instructions:
  1. Identify any profane words or phrases in the input text.
  2. Replace each profane word with a series of asterisks (*) of the same length as the original word.
  3. If there is profanity present, set isProfane to true. Otherwise, set it to false.
  4. Return the filtered text and the isProfane boolean value.
  `,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const filterProfanityFlow = ai.defineFlow(
  {
    name: 'filterProfanityFlow',
    inputSchema: FilterProfanityInputSchema,
    outputSchema: FilterProfanityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
