import { MasteryRecord } from '@/store/storagePort';

/**
 * Pick the next concept to review
 * 80% chance: pick from due items (prioritizing weakest)
 * 20% chance: pick a random weak item for extra practice
 */
export function pickNextConcept(
  allConcepts: string[],
  getMastery: (id: string) => MasteryRecord
): string {
  const now = Date.now();
  const masteryData = allConcepts.map(id => ({
    id,
    ...getMastery(id),
  }));

  // Separate due and not-due items
  const dueItems = masteryData.filter(m => m.nextDue <= now);
  const weakItems = masteryData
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

  // Fallback: random concept
  return allConcepts[Math.floor(Math.random() * allConcepts.length)];
}

/**
 * Generate a session of N concepts
 */
export function generateSession(
  count: number,
  allConcepts: string[],
  getMastery: (id: string) => MasteryRecord
): string[] {
  const session: string[] = [];
  const used = new Set<string>();

  for (let i = 0; i < count; i++) {
    let attempts = 0;
    let concept: string;

    // Try to avoid duplicates within a session
    do {
      concept = pickNextConcept(allConcepts, getMastery);
      attempts++;
    } while (used.has(concept) && attempts < 10);

    session.push(concept);
    used.add(concept);
  }

  return session;
}
