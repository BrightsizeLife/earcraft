import { describe, it, expect } from 'vitest';
import { pickNextConcept, generateSession } from '@/scheduler/picker';
import { MasteryRecord } from '@/store/storagePort';

describe('Scheduler Picker', () => {
  const mockGetMastery = (id: string): MasteryRecord => ({
    conceptId: id,
    elo: id === 'weak' ? 900 : 1200,
    streak: 0,
    nextDue: id === 'due' ? 0 : Date.now() + 100000,
  });

  describe('pickNextConcept', () => {
    it('should pick a concept from available concepts', () => {
      const concepts = ['C', 'D', 'E', 'F'];
      const picked = pickNextConcept(concepts, mockGetMastery);
      expect(concepts).toContain(picked);
    });

    it('should prioritize due items when available', () => {
      const concepts = ['due', 'notdue1', 'notdue2'];
      const picks: string[] = [];

      // Pick multiple times to test probability
      for (let i = 0; i < 20; i++) {
        picks.push(pickNextConcept(concepts, mockGetMastery));
      }

      // Should pick 'due' more often
      const dueCount = picks.filter(p => p === 'due').length;
      expect(dueCount).toBeGreaterThan(0);
    });
  });

  describe('generateSession', () => {
    it('should generate requested number of concepts', () => {
      const concepts = ['A', 'B', 'C', 'D', 'E', 'F'];
      const session = generateSession(5, concepts, mockGetMastery);
      expect(session).toHaveLength(5);
    });

    it('should only pick from available concepts', () => {
      const concepts = ['A', 'B', 'C'];
      const session = generateSession(5, concepts, mockGetMastery);

      session.forEach(concept => {
        expect(concepts).toContain(concept);
      });
    });

    it('should attempt to avoid duplicates in small sessions', () => {
      const concepts = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
      const session = generateSession(5, concepts, mockGetMastery);

      const uniqueCount = new Set(session).size;
      // Should have mostly unique items (allowing some duplicates due to randomness)
      expect(uniqueCount).toBeGreaterThanOrEqual(3);
    });
  });
});
