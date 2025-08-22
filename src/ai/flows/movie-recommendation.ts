'use server';

/**
 * @fileOverview Recommends movies based on a user's viewing history.
 *
 * - recommendMovies - A function that recommends movies based on viewing history.
 * - MovieRecommendationInput - The input type for the recommendMovies function.
 * - MovieRecommendationOutput - The return type for the recommendMovies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MovieRecommendationInputSchema = z.object({
  viewingHistory: z
    .string()
    .describe('A comma separated list of movies the user has watched.'),
});
export type MovieRecommendationInput = z.infer<typeof MovieRecommendationInputSchema>;

const MovieRecommendationOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A comma separated list of movie recommendations.'),
});
export type MovieRecommendationOutput = z.infer<typeof MovieRecommendationOutputSchema>;

export async function recommendMovies(input: MovieRecommendationInput): Promise<MovieRecommendationOutput> {
  return recommendMoviesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'movieRecommendationPrompt',
  input: {schema: MovieRecommendationInputSchema},
  output: {schema: MovieRecommendationOutputSchema},
  prompt: `You are a movie expert.  Given a list of movies a user has watched, recommend other movies they might like.

Watched: {{{viewingHistory}}}

Recommendations:`, 
});

const recommendMoviesFlow = ai.defineFlow(
  {
    name: 'recommendMoviesFlow',
    inputSchema: MovieRecommendationInputSchema,
    outputSchema: MovieRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
