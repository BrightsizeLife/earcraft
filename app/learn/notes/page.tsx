'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { NOTE_MAP, PitchClass } from '@/data/colors';
import { NOTE_SYMBOLS } from '@/data/symbols';
import { playPitchClass, getJitteredOctave } from '@/audio/note';
import { useMastery } from '@/store/useMastery';

const ALL_NOTES: PitchClass[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export default function NotePairingMode() {
  const router = useRouter();
  const { loadMastery, incrementExposures } = useMastery();

  const [session, setSession] = useState<PitchClass[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    initSession();
  }, []);

  const initSession = async () => {
    await loadMastery();
    // Shuffle all 12 notes
    const shuffled = [...ALL_NOTES].sort(() => Math.random() - 0.5);
    setSession(shuffled);
    setCurrentIndex(0);
    setComplete(false);
  };

  const handlePlayAudio = async () => {
    if (session.length === 0) return;
    const note = session[currentIndex];
    const octave = getJitteredOctave(4, 1);
    await playPitchClass(note, octave);
  };

  const handleNext = async () => {
    const note = session[currentIndex];
    await incrementExposures(note);

    if (currentIndex + 1 < session.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setComplete(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === ' ') {
      e.preventDefault();
      handlePlayAudio();
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      handleNext();
    }
  };

  if (session.length === 0) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (complete) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold mb-4 text-center">Pairing Complete! 🎉</h1>
          <p className="text-center mb-6">
            You've been exposed to all 12 notes. Ready to quiz yourself?
          </p>
          <div className="space-y-2">
            <button
              onClick={initSession}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Repeat Pairing
            </button>
            <button
              onClick={() => router.push('/play/note')}
              className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Start Quiz
            </button>
            <button
              onClick={() => router.push('/')}
              className="w-full py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentNote = session[currentIndex];
  const noteEntry = NOTE_MAP[currentNote];
  const symbol = NOTE_SYMBOLS[noteEntry.symbolId];

  return (
    <div
      className="min-h-screen bg-gray-50 py-8 px-4"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <div className="max-w-4xl mx-auto mb-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Note Pairing Mode</h1>
          <div className="text-lg font-semibold">
            {currentIndex + 1} / {session.length}
          </div>
        </div>
        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${((currentIndex + 1) / session.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-lg">
        {/* Audio Control */}
        <div className="text-center mb-8">
          <button
            onClick={handlePlayAudio}
            className="px-8 py-4 text-xl bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300"
          >
            🔊 Play Note
          </button>
          <p className="text-sm text-gray-600 mt-2">Keyboard: Space to replay</p>
        </div>

        {/* Big Letter + Symbol Display */}
        <div className="text-center mb-8 p-8 bg-gray-50 rounded-lg">
          <div className="text-8xl font-bold mb-4">{currentNote}</div>
          <div className="flex justify-center mb-4">
            <img
              src={symbol.svgPath}
              alt={symbol.name}
              className="w-32 h-32"
              style={{ color: `hsl(${noteEntry.hue}, 70%, 50%)` }}
            />
          </div>
          <div className="text-2xl text-gray-700">{symbol.name}</div>
        </div>

        {/* Navigation */}
        <div className="space-y-2">
          <button
            onClick={handleNext}
            className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:ring-4 focus:ring-green-300"
          >
            Next (Enter)
          </button>
          <button
            onClick={() => router.push('/')}
            className="w-full py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            Exit
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-4 text-center">
          Learn to associate notes with their symbols before quizzing.
        </p>
      </div>
    </div>
  );
}
