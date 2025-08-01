'use server';
/**
 * @fileOverview This file defines a Genkit flow for curating relevant case studies based on user interests.
 * 
 * curateCaseStudies - A function that curates case studies based on user interests.
 * CurateCaseStudiesInput - The input type for the curateCaseStudies function.
 * CurateCaseStudiesOutput - The return type for the curateCaseStudies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CaseStudyCuratorInputSchema = z.object({
  userInterest: z
    .string()
    .describe('The user interest to find relevant case studies for.'),
  caseStudies: z.array(z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
  })).describe('An array of case studies to curate from.')
});
export type CaseStudyCuratorInput = z.infer<typeof CaseStudyCuratorInputSchema>;

const CaseStudyCuratorOutputSchema = z.array(z.object({
  title: z.string(),
  description: z.string(),
  content: z.string(),
})).describe('An array of curated case studies relevant to the user interest.');
export type CaseStudyCuratorOutput = z.infer<typeof CaseStudyCuratorOutputSchema>;

export async function curateCaseStudies(input: CaseStudyCuratorInput): Promise<CaseStudyCuratorOutput> {
  return caseStudyCuratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'caseStudyCuratorPrompt',
  input: {schema: CaseStudyCuratorInputSchema},
  output: {schema: CaseStudyCuratorOutputSchema},
  prompt: `You are an expert AI assistant specializing in curating case studies based on user interests for Wisetusks, a company specializing in marketing, video shoots, AI automation, and ad making.\n
You will receive a user interest and a list of case studies.\nYour goal is to curate the case studies that are most relevant to the user interest, focusing on how Wisetusks\' services can address the user\'s needs.\nUser Interest: {{{userInterest}}}\n\nCase Studies:\n{{#each caseStudies}}\nTitle: {{{this.title}}}\nDescription: {{{this.description}}}\nContent: {{{this.content}}}\n{{/each}}\n\nReturn only the case studies that are highly relevant to the user interest. Make sure to include all fields. Focus on how Wisetusks\' services (marketing, video shoots, AI automation, and ad making) can address the user\'s needs highlighted in each case study.\n`,
});

const caseStudyCuratorFlow = ai.defineFlow(
  {
    name: 'caseStudyCuratorFlow',
    inputSchema: CaseStudyCuratorInputSchema,
    outputSchema: CaseStudyCuratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
