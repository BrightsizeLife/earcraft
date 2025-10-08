import { PitchClass } from '@/audio/note';

export interface ColorMapping {
  pitch: PitchClass;
  color: string;
  label: string;
}

export const defaultColorMapping: ColorMapping[] = [
  { pitch: 'C', color: '#FF0000', label: 'Red' },
  { pitch: 'C#', color: '#FF8800', label: 'Orange' },
  { pitch: 'D', color: '#FFFF00', label: 'Yellow' },
  { pitch: 'D#', color: '#CCFF00', label: 'Lime' },
  { pitch: 'E', color: '#00FF00', label: 'Green' },
  { pitch: 'F', color: '#00FF88', label: 'Mint' },
  { pitch: 'F#', color: '#00FFFF', label: 'Cyan' },
  { pitch: 'G', color: '#0088FF', label: 'Sky' },
  { pitch: 'G#', color: '#0000FF', label: 'Blue' },
  { pitch: 'A', color: '#8800FF', label: 'Purple' },
  { pitch: 'A#', color: '#FF00FF', label: 'Magenta' },
  { pitch: 'B', color: '#FF0088', label: 'Pink' },
];

export { PitchClass };
