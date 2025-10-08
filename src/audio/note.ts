import * as Tone from 'tone';

export type PitchClass = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';

const synth = new Tone.Synth().toDestination();

/**
 * Play a pitch class at a given octave
 */
export async function playPitchClass(pitch: PitchClass, octave: number): Promise<void> {
  await Tone.start();
  const note = `${pitch}${octave}`;
  synth.triggerAttackRelease(note, '0.5');
}

/**
 * Get random octave with jitter from base octave
 */
export function getJitteredOctave(baseOctave: number = 4, jitterRange: number = 1): number {
  const jitter = Math.floor(Math.random() * (jitterRange * 2 + 1)) - jitterRange;
  return Math.max(1, Math.min(7, baseOctave + jitter));
}
