/**
 * Calculate expected score (probability of success)
 * @param ratingA - ELO rating of player A
 * @param ratingB - ELO rating of player B (or difficulty)
 * @returns Expected score between 0 and 1
 */
export function expected(ratingA: number, ratingB: number): number {
  return 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));
}

/**
 * Update ELO rating based on performance
 * @param currentElo - Current ELO rating
 * @param actualScore - Actual score (1 = correct, 0 = incorrect)
 * @param opponentElo - Opponent/difficulty rating (default 1000)
 * @param questionType - 'mc' (multiple choice) or 'fr' (free response)
 * @returns New ELO rating
 */
export function updateElo(
  currentElo: number,
  actualScore: number,
  opponentElo: number = 1000,
  questionType: 'mc' | 'fr' = 'mc'
): number {
  const K = questionType === 'mc' ? 24 : 48; // FR has higher K factor
  const expectedScore = expected(currentElo, opponentElo);
  const newElo = currentElo + K * (actualScore - expectedScore);
  return Math.max(100, Math.round(newElo)); // Minimum ELO of 100
}

/**
 * Calculate next due time based on performance
 * @param correct - Whether the answer was correct
 * @param streak - Current streak count
 * @returns Milliseconds until next due
 */
export function calculateNextDue(correct: boolean, streak: number): number {
  if (!correct) {
    return 0; // Review immediately
  }

  // Simple spaced repetition: 1h, 4h, 1d, 3d, 7d, 14d, 30d
  const intervals = [
    1000 * 60 * 60,         // 1 hour
    1000 * 60 * 60 * 4,     // 4 hours
    1000 * 60 * 60 * 24,    // 1 day
    1000 * 60 * 60 * 24 * 3,  // 3 days
    1000 * 60 * 60 * 24 * 7,  // 7 days
    1000 * 60 * 60 * 24 * 14, // 14 days
    1000 * 60 * 60 * 24 * 30, // 30 days
  ];

  const index = Math.min(streak, intervals.length - 1);
  return Date.now() + intervals[index];
}
