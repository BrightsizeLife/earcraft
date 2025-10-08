import { PitchClass } from '@/audio/note';

export interface ColorMapping {
  pitch: PitchClass;
  color: string;
  label: string;
}

export interface NoteMapEntry {
  hue: number;
  label: PitchClass;
  symbolId: string;
}

export const NOTE_MAP: Record<PitchClass, NoteMapEntry> = {
  'C':  { hue: 0,   label: 'C',  symbolId: 'nC' },
  'C#': { hue: 30,  label: 'C#', symbolId: 'nCs' },
  'D':  { hue: 60,  label: 'D',  symbolId: 'nD' },
  'D#': { hue: 90,  label: 'D#', symbolId: 'nDs' },
  'E':  { hue: 120, label: 'E',  symbolId: 'nE' },
  'F':  { hue: 150, label: 'F',  symbolId: 'nF' },
  'F#': { hue: 180, label: 'F#', symbolId: 'nFs' },
  'G':  { hue: 210, label: 'G',  symbolId: 'nG' },
  'G#': { hue: 240, label: 'G#', symbolId: 'nGs' },
  'A':  { hue: 270, label: 'A',  symbolId: 'nA' },
  'A#': { hue: 300, label: 'A#', symbolId: 'nAs' },
  'B':  { hue: 330, label: 'B',  symbolId: 'nB' },
};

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
