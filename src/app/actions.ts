"use server";

import { recommendMovies } from "@/ai/flows/movie-recommendation";

export async function getMovieRecommendations(viewingHistory: string) {
  try {
    const result = await recommendMovies({ viewingHistory });
    return result;
  } catch (error) {
    console.error("Error getting movie recommendations:", error);
    throw new Error("Failed to get movie recommendations from AI.");
  }
}
