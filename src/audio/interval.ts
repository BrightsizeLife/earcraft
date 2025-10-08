import * as Tone from 'tone';

const synth = new Tone.Synth().toDestination();
const polySynth = new Tone.PolySynth(Tone.Synth).toDestination();

/**
 * Play an interval from a root note
 * @param semitones - 0 (unison) to 12 (octave)
 * @param direction - 'up' or 'down' for melodic intervals
 * @param harmonic - if true, play both notes simultaneously
 */
export async function playInterval(
  semitones: number,
  direction: 'up' | 'down' = 'up',
  harmonic: boolean = false
): Promise<void> {
  await Tone.start();

  const rootNote = 'C4';
  const rootMidi = Tone.Frequency(rootNote).toMidi();
  const intervalMidi = direction === 'up'
    ? rootMidi + semitones
    : rootMidi - semitones;

  const intervalNote = Tone.Frequency(intervalMidi, 'midi').toNote();

  if (harmonic) {
    polySynth.triggerAttackRelease([rootNote, intervalNote], '1');
  } else {
    synth.triggerAttackRelease(rootNote, '0.5');
    await new Promise(resolve => setTimeout(resolve, 600));
    synth.triggerAttackRelease(intervalNote, '0.5');
  }
}
