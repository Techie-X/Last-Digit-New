
'use server';

import { generateLuckyNumbers, GenerateLuckyNumbersInput, GenerateLuckyNumbersOutput } from '@/ai/flows/generate-lucky-numbers';
import { z } from 'zod';

const GenerateLuckyNumbersInputSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  birthdate: z.string().min(1, { message: "Please select your birthdate." }),
  luckyNumberCount: z.number(),
});

export async function getLuckyNumbers(
  input: GenerateLuckyNumbersInput
): Promise<GenerateLuckyNumbersOutput> {
  const parsedInput = GenerateLuckyNumbersInputSchema.safeParse(input);
  if (!parsedInput.success) {
    throw new Error('Invalid input.');
  }

  try {
    const result = await generateLuckyNumbers(parsedInput.data);
    return result;
  } catch (error) {
    console.error('Error generating lucky numbers:', error);
    throw new Error('Failed to generate lucky numbers. The AI may be temporarily unavailable.');
  }
}
