import { describe, it, expect } from 'vitest';
import { expected, updateElo, calculateNextDue } from '@/scheduler/elo';

describe('ELO System', () => {
  describe('expected', () => {
    it('should return 0.5 for equal ratings', () => {
      expect(expected(1000, 1000)).toBeCloseTo(0.5);
    });

    it('should return higher probability for higher rated player', () => {
      const result = expected(1200, 1000);
      expect(result).toBeGreaterThan(0.5);
    });

    it('should return lower probability for lower rated player', () => {
      const result = expected(800, 1000);
      expect(result).toBeLessThan(0.5);
    });
  });

  describe('updateElo', () => {
    it('should increase ELO on correct answer', () => {
      const newElo = updateElo(1000, 1, 1000, 'mc');
      expect(newElo).toBeGreaterThan(1000);
    });

    it('should decrease ELO on incorrect answer', () => {
      const newElo = updateElo(1000, 0, 1000, 'mc');
      expect(newElo).toBeLessThan(1000);
    });

    it('should have higher K factor for free response', () => {
      const mcChange = Math.abs(updateElo(1000, 1, 1000, 'mc') - 1000);
      const frChange = Math.abs(updateElo(1000, 1, 1000, 'fr') - 1000);
      expect(frChange).toBeGreaterThan(mcChange);
    });

    it('should enforce minimum ELO of 100', () => {
      const newElo = updateElo(100, 0, 2000, 'fr');
      expect(newElo).toBeGreaterThanOrEqual(100);
    });
  });

  describe('calculateNextDue', () => {
    it('should return 0 (immediate) for incorrect answer', () => {
      const nextDue = calculateNextDue(false, 5);
      expect(nextDue).toBe(0);
    });

    it('should return future timestamp for correct answer', () => {
      const now = Date.now();
      const nextDue = calculateNextDue(true, 0);
      expect(nextDue).toBeGreaterThan(now);
    });

    it('should increase interval with streak', () => {
      const due1 = calculateNextDue(true, 0);
      const due2 = calculateNextDue(true, 2);
      // Due2 should be further in the future relative to now
      const now = Date.now();
      expect(due2 - now).toBeGreaterThan(due1 - now);
    });
  });
});
