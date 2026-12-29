import { fetchArtistStats, fetchSearchedArtists, fetchVoiceArtists } from "@/lib/artists";
import { fetchHomeConcerts } from "@/lib/concerts.functions";
import { hasPublishedQuizCycle } from "@/lib/quiz.server";
import { fetchLatestReviews } from "@/lib/reviews.functions";

/** Everything the front page needs, fetched side by side so that no query waits for another. */
export async function loadHome() {
  const [stats, voices, searched, reviews, concerts, hasQuiz] = await Promise.all([
    fetchArtistStats(),
    fetchVoiceArtists(),
    fetchSearchedArtists(),
    fetchLatestReviews(),
    fetchHomeConcerts(),
    hasPublishedQuizCycle(),
  ]);
  return { ...stats, voices, searched, reviews, concerts, hasQuiz };
}

export type HomeData = Awaited<ReturnType<typeof loadHome>>;
