import Dexie, { Table } from 'dexie';

export interface MasteryRecord {
  conceptId: string;
  elo: number;
  streak: number;
  nextDue: number;
  lastReviewed?: number;
  // Note-specific fields
  exposures?: number;
  elo_letter?: number;
  elo_symbol?: number;
  elo_dual?: number;
}

export interface MappingProfile {
  id: string;
  type: 'note' | 'interval';
  name: string;
  data: any;
  createdAt: number;
  updatedAt: number;
}

export interface StoragePort {
  getMastery(conceptId: string): Promise<MasteryRecord | undefined>;
  setMastery(record: MasteryRecord): Promise<void>;
  getAllMastery(): Promise<MasteryRecord[]>;
  getMapping(id: string): Promise<MappingProfile | undefined>;
  setMapping(profile: MappingProfile): Promise<void>;
  getAllMappings(): Promise<MappingProfile[]>;
}

class EarcraftDB extends Dexie {
  mastery!: Table<MasteryRecord, string>;
  mappings!: Table<MappingProfile, string>;

  constructor() {
    super('earcraft');
    this.version(1).stores({
      mastery: 'conceptId, nextDue, elo',
      mappings: 'id, type',
    });
  }
}

const db = new EarcraftDB();

export const localPort: StoragePort = {
  async getMastery(conceptId: string) {
    return await db.mastery.get(conceptId);
  },

  async setMastery(record: MasteryRecord) {
    await db.mastery.put(record);
  },

  async getAllMastery() {
    return await db.mastery.toArray();
  },

  async getMapping(id: string) {
    return await db.mappings.get(id);
  },

  async setMapping(profile: MappingProfile) {
    await db.mappings.put(profile);
  },

  async getAllMappings() {
    return await db.mappings.toArray();
  },
};
