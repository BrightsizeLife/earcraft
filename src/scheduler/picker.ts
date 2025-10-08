import { MasteryRecord } from '@/store/storagePort';

/**
 * Pick the next concept to review
 * 80% chance: pick from due items (prioritizing weakest)
 * 20% chance: pick a random weak item for extra practice
 * @param mode - 'note' or 'interval' - affects exposure gating
 */
export function pickNextConcept(
  allConcepts: string[],
  getMastery: (id: string) => MasteryRecord,
  mode: 'note' | 'interval' = 'interval'
): string {
  const now = Date.now();
  const masteryData = allConcepts.map(id => ({
    id,
    ...getMastery(id),
  }));

  // For notes, filter out items with exposures < 3
  const eligibleItems = mode === 'note'
    ? masteryData.filter(m => (m.exposures || 0) >= 3)
    : masteryData;

  // If no eligible items (all have exposures < 3), return random for pairing
  if (eligibleItems.length === 0) {
    return allConcepts[Math.floor(Math.random() * allConcepts.length)];
  }

  // Separate due and not-due items
  const dueItems = eligibleItems.filter(m => m.nextDue <= now);
  const weakItems = eligibleItems
    .filter(m => m.elo < 1200)
    .sort((a, b) => a.elo - b.elo);

  // 80/20 split
  const useDue = Math.random() < 0.8;

  if (useDue && dueItems.length > 0) {
    // Pick weakest due item
    dueItems.sort((a, b) => a.elo - b.elo);
    return dueItems[0].id;
  }

  if (weakItems.length > 0) {
    // Pick random weak item
    const index = Math.floor(Math.random() * Math.min(5, weakItems.length));
    return weakItems[index].id;
  }

  // Fallback: random eligible concept
  return eligibleItems[Math.floor(Math.random() * eligibleItems.length)].id;
}

/**
 * Generate a session of N concepts
 * @param mode - 'note' or 'interval' - affects exposure gating
 */
export function generateSession(
  count: number,
  allConcepts: string[],
  getMastery: (id: string) => MasteryRecord,
  mode: 'note' | 'interval' = 'interval'
): string[] {
  const session: string[] = [];
  const used = new Set<string>();

  for (let i = 0; i < count; i++) {
    let attempts = 0;
    let concept: string;

    // Try to avoid duplicates within a session
    do {
      concept = pickNextConcept(allConcepts, getMastery, mode);
      attempts++;
    } while (used.has(concept) && attempts < 10);

    session.push(concept);
    used.add(concept);
  }

  return session;
}
