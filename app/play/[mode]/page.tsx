'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import QuizCard, { QuestionType } from '@/components/QuizCard';
import { useMappings } from '@/store/useMappings';
import { useMastery } from '@/store/useMastery';
import { generateSession } from '@/scheduler/picker';
import { updateElo, calculateNextDue } from '@/scheduler/elo';
import { playPitchClass, getJitteredOctave, PitchClass } from '@/audio/note';
import { playInterval } from '@/audio/interval';

const SESSION_SIZE = 10;

export default function PlaySession() {
  const params = useParams();
  const router = useRouter();
  const mode = params?.mode as 'note' | 'interval';

  const { noteMapping, intervalMapping, loadMappings } = useMappings();
  const { loadMastery, getMastery, updateMastery, incrementStreak, resetStreak } = useMastery();

  const [sessionConcepts, setSessionConcepts] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [questionType, setQuestionType] = useState<QuestionType>('mc');
  const [sessionResults, setSessionResults] = useState<{ concept: string; correct: boolean }[]>([]);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [direction, setDirection] = useState<'up' | 'down'>('up');

  useEffect(() => {
    initSession();
  }, [mode]);

  const initSession = async () => {
    await loadMappings();
    await loadMastery();

    const allConcepts = mode === 'note'
      ? noteMapping.map(m => m.pitch)
      : intervalMapping.map(m => m.id);

    const session = generateSession(SESSION_SIZE, allConcepts, getMastery);
    setSessionConcepts(session);
    setCurrentIndex(0);
    setSessionComplete(false);
    setSessionResults([]);

    // Random question type and direction
    setQuestionType(Math.random() < 0.5 ? 'mc' : 'fr');
    if (mode === 'interval') {
      setDirection(Math.random() < 0.5 ? 'up' : 'down');
    }
  };

  const handlePlayAudio = async () => {
    if (sessionConcepts.length === 0) return;

    const concept = sessionConcepts[currentIndex];

    if (mode === 'note') {
      const pitch = concept as PitchClass;
      const octave = getJitteredOctave(4, 1);
      await playPitchClass(pitch, octave);
    } else {
      const intervalData = intervalMapping.find(i => i.id === concept);
      if (intervalData) {
        await playInterval(intervalData.semitones, direction, false);
      }
    }
  };

  const handleAnswer = async (correct: boolean, type: QuestionType) => {
    const concept = sessionConcepts[currentIndex];
    const mastery = getMastery(concept);

    // Update ELO
    const newElo = updateElo(mastery.elo, correct ? 1 : 0, 1000, type);

    // Update streak
    if (correct) {
      await incrementStreak(concept);
    } else {
      await resetStreak(concept);
    }

    const newStreak = correct ? mastery.streak + 1 : 0;
    const nextDue = calculateNextDue(correct, newStreak);

    await updateMastery(concept, {
      elo: newElo,
      nextDue,
      lastReviewed: Date.now(),
    });

    setSessionResults([...sessionResults, { concept, correct }]);

    // Move to next or complete
    setTimeout(() => {
      if (currentIndex + 1 < sessionConcepts.length) {
        setCurrentIndex(currentIndex + 1);
        setQuestionType(Math.random() < 0.5 ? 'mc' : 'fr');
        if (mode === 'interval') {
          setDirection(Math.random() < 0.5 ? 'up' : 'down');
        }
      } else {
        setSessionComplete(true);
      }
    }, 2000);
  };

  if (sessionComplete) {
    const correctCount = sessionResults.filter(r => r.correct).length;
    const accuracy = Math.round((correctCount / sessionResults.length) * 100);

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold mb-4 text-center">Session Complete! 🎉</h1>
          <div className="text-center mb-6">
            <p className="text-5xl font-bold text-blue-600">{accuracy}%</p>
            <p className="text-gray-600 mt-2">
              {correctCount} / {sessionResults.length} correct
            </p>
          </div>
          <div className="space-y-2 mb-6">
            {sessionResults.map((result, idx) => (
              <div
                key={idx}
                className={`p-2 rounded ${result.correct ? 'bg-green-100' : 'bg-red-100'}`}
              >
                {result.correct ? '✓' : '✗'} {result.concept}
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <button
              onClick={initSession}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              New Session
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

  if (sessionConcepts.length === 0) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const currentConcept = sessionConcepts[currentIndex];
  const mapping = mode === 'note'
    ? noteMapping.find(m => m.pitch === currentConcept)
    : intervalMapping.find(m => m.id === currentConcept);

  if (!mapping) return null;

  // Generate options for MC
  const allOptions = mode === 'note'
    ? noteMapping.map(m => m.label)
    : intervalMapping.map(m => m.displayName);

  const options = questionType === 'mc'
    ? [
        mode === 'note' ? (mapping as any).label : (mapping as any).displayName,
        ...allOptions
          .filter(opt => opt !== (mode === 'note' ? (mapping as any).label : (mapping as any).displayName))
          .sort(() => Math.random() - 0.5)
          .slice(0, 3),
      ].sort(() => Math.random() - 0.5)
    : [];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto mb-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            {mode === 'note' ? 'Note Training' : 'Interval Training'}
          </h1>
          <div className="text-lg font-semibold">
            {currentIndex + 1} / {sessionConcepts.length}
          </div>
        </div>
        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${((currentIndex + 1) / sessionConcepts.length) * 100}%` }}
          />
        </div>
      </div>

      <QuizCard
        mode={mode}
        questionType={questionType}
        correctAnswer={mode === 'note' ? (mapping as any).label : (mapping as any).displayName}
        options={options}
        displayLabel={mode === 'note' ? (mapping as any).label : (mapping as any).displayName}
        displayColor={mode === 'note' ? (mapping as any).color : undefined}
        direction={mode === 'interval' ? direction : undefined}
        onAnswer={handleAnswer}
        onPlayAudio={handlePlayAudio}
      />
    </div>
  );
}
