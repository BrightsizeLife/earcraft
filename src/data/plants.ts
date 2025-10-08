export interface PlantMapping {
  id: string;
  semitones: number;
  name: string;
  displayName: string;
}

export const defaultPlantMapping: PlantMapping[] = [
  { id: 'unison', semitones: 0, name: 'Unison', displayName: 'Cactus' },
  { id: 'minor-2nd', semitones: 1, name: 'Minor 2nd', displayName: 'Moss' },
  { id: 'major-2nd', semitones: 2, name: 'Major 2nd', displayName: 'Grass' },
  { id: 'minor-3rd', semitones: 3, name: 'Minor 3rd', displayName: 'Fern' },
  { id: 'major-3rd', semitones: 4, name: 'Major 3rd', displayName: 'Clover' },
  { id: 'perfect-4th', semitones: 5, name: 'Perfect 4th', displayName: 'Bamboo' },
  { id: 'tritone', semitones: 6, name: 'Tritone', displayName: 'Thistle' },
  { id: 'perfect-5th', semitones: 7, name: 'Perfect 5th', displayName: 'Oak' },
  { id: 'minor-6th', semitones: 8, name: 'Minor 6th', displayName: 'Pine' },
  { id: 'major-6th', semitones: 9, name: 'Major 6th', displayName: 'Maple' },
  { id: 'minor-7th', semitones: 10, name: 'Minor 7th', displayName: 'Willow' },
  { id: 'major-7th', semitones: 11, name: 'Major 7th', displayName: 'Birch' },
  { id: 'octave', semitones: 12, name: 'Octave', displayName: 'Sequoia' },
];
