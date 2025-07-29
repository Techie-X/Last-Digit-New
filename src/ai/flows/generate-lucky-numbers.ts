'use server';

/**
 * @fileOverview Generates a list of personalized lucky numbers based on user's personal information.
 *
 * - generateLuckyNumbers - A function that generates lucky numbers.
 * - GenerateLuckyNumbersInput - The input type for the generateLuckyNumbers function.
 * - GenerateLuckyNumbersOutput - The return type for the generateLuckyNumbers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLuckyNumbersInputSchema = z.object({
  name: z.string().describe('Your name'),
  birthdate: z.string().describe('Your birthdate (YYYY-MM-DD)'),
  luckyNumberCount: z.number().describe('The number of lucky numbers to generate'),
});
export type GenerateLuckyNumbersInput = z.infer<typeof GenerateLuckyNumbersInputSchema>;

const GenerateLuckyNumbersOutputSchema = z.object({
  luckyNumbers: z.array(z.number()).describe('A list of lucky numbers'),
});
export type GenerateLuckyNumbersOutput = z.infer<typeof GenerateLuckyNumbersOutputSchema>;

export async function generateLuckyNumbers(input: GenerateLuckyNumbersInput): Promise<GenerateLuckyNumbersOutput> {
  return generateLuckyNumbersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLuckyNumbersPrompt',
  input: {schema: GenerateLuckyNumbersInputSchema},
  output: {schema: GenerateLuckyNumbersOutputSchema},
  prompt: `You are a lucky number generator. Generate a list of lucky numbers for the user based on their personal information.

Name: {{{name}}}
Birthdate: {{{birthdate}}}
Number of lucky numbers to generate: {{{luckyNumberCount}}}

Output a JSON array of numbers. Do not include any other text. The numbers should be between 1 and 99.

Here is an example output:
[1, 2, 3, 4, 5]`, 
});

const generateLuckyNumbersFlow = ai.defineFlow(
  {
    name: 'generateLuckyNumbersFlow',
    inputSchema: GenerateLuckyNumbersInputSchema,
    outputSchema: GenerateLuckyNumbersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
