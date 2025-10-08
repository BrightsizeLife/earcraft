import { create } from 'zustand';
import { defaultColorMapping, ColorMapping } from '@/data/colors';
import { defaultPlantMapping, PlantMapping } from '@/data/plants';
import { localPort, MappingProfile } from './storagePort';

interface MappingsState {
  noteMapping: ColorMapping[];
  intervalMapping: PlantMapping[];
  loadMappings: () => Promise<void>;
  saveNoteMapping: (mapping: ColorMapping[]) => Promise<void>;
  saveIntervalMapping: (mapping: PlantMapping[]) => Promise<void>;
  exportMapping: (type: 'note' | 'interval') => string;
  importMapping: (type: 'note' | 'interval', json: string) => Promise<void>;
}

export const useMappings = create<MappingsState>((set, get) => ({
  noteMapping: defaultColorMapping,
  intervalMapping: defaultPlantMapping,

  loadMappings: async () => {
    const mappings = await localPort.getAllMappings();
    const noteProfile = mappings.find(m => m.type === 'note');
    const intervalProfile = mappings.find(m => m.type === 'interval');

    set({
      noteMapping: noteProfile?.data || defaultColorMapping,
      intervalMapping: intervalProfile?.data || defaultPlantMapping,
    });
  },

  saveNoteMapping: async (mapping: ColorMapping[]) => {
    const profile: MappingProfile = {
      id: 'note-default',
      type: 'note',
      name: 'Default Note Mapping',
      data: mapping,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    await localPort.setMapping(profile);
    set({ noteMapping: mapping });
  },

  saveIntervalMapping: async (mapping: PlantMapping[]) => {
    const profile: MappingProfile = {
      id: 'interval-default',
      type: 'interval',
      name: 'Default Interval Mapping',
      data: mapping,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    await localPort.setMapping(profile);
    set({ intervalMapping: mapping });
  },

  exportMapping: (type: 'note' | 'interval') => {
    const data = type === 'note' ? get().noteMapping : get().intervalMapping;
    return JSON.stringify(data, null, 2);
  },

  importMapping: async (type: 'note' | 'interval', json: string) => {
    try {
      const data = JSON.parse(json);
      if (type === 'note') {
        await get().saveNoteMapping(data);
      } else {
        await get().saveIntervalMapping(data);
      }
    } catch (e) {
      throw new Error('Invalid JSON format');
    }
  },
}));
