import { create } from 'zustand';
import { localPort, MasteryRecord } from './storagePort';

const DEFAULT_ELO = 1000;

interface MasteryState {
  records: Map<string, MasteryRecord>;
  loadMastery: () => Promise<void>;
  getMastery: (conceptId: string) => MasteryRecord;
  updateMastery: (conceptId: string, update: Partial<MasteryRecord>) => Promise<void>;
  incrementStreak: (conceptId: string) => Promise<void>;
  resetStreak: (conceptId: string) => Promise<void>;
  incrementExposures: (conceptId: string) => Promise<void>;
  getExposures: (conceptId: string) => number;
}

export const useMastery = create<MasteryState>((set, get) => ({
  records: new Map(),

  loadMastery: async () => {
    const all = await localPort.getAllMastery();
    const map = new Map(all.map(r => [r.conceptId, r]));
    set({ records: map });
  },

  getMastery: (conceptId: string) => {
    const existing = get().records.get(conceptId);
    if (existing) return existing;

    // Return default for new concept
    return {
      conceptId,
      elo: DEFAULT_ELO,
      streak: 0,
      nextDue: 0, // Due immediately
      lastReviewed: undefined,
      exposures: 0,
      elo_letter: DEFAULT_ELO,
      elo_symbol: DEFAULT_ELO,
      elo_dual: DEFAULT_ELO,
    };
  },

  updateMastery: async (conceptId: string, update: Partial<MasteryRecord>) => {
    const current = get().getMastery(conceptId);
    const updated = { ...current, ...update };

    await localPort.setMastery(updated);

    const records = new Map(get().records);
    records.set(conceptId, updated);
    set({ records });
  },

  incrementStreak: async (conceptId: string) => {
    const current = get().getMastery(conceptId);
    await get().updateMastery(conceptId, {
      streak: current.streak + 1,
    });
  },

  resetStreak: async (conceptId: string) => {
    await get().updateMastery(conceptId, {
      streak: 0,
    });
  },

  incrementExposures: async (conceptId: string) => {
    const current = get().getMastery(conceptId);
    await get().updateMastery(conceptId, {
      exposures: (current.exposures || 0) + 1,
    });
  },

  getExposures: (conceptId: string) => {
    const mastery = get().getMastery(conceptId);
    return mastery.exposures || 0;
  },
}));
