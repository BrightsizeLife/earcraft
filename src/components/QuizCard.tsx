'use client';

import { useState, useEffect } from 'react';

export type QuestionType = 'mc' | 'fr';

export interface QuizCardProps {
  mode: 'note' | 'interval';
  questionType: QuestionType;
  correctAnswer: string;
  options?: string[]; // For MC
  displayLabel: string; // Color name or plant name
  displayColor?: string; // For note mode
  direction?: 'up' | 'down'; // For interval mode
  onAnswer: (correct: boolean, type: QuestionType) => void;
  onPlayAudio: () => void;
}

export default function QuizCard({
  mode,
  questionType,
  correctAnswer,
  options = [],
  displayLabel,
  displayColor,
  direction,
  onAnswer,
  onPlayAudio,
}: QuizCardProps) {
  const [revealed, setRevealed] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [frInput, setFrInput] = useState('');

  useEffect(() => {
    // Reset on new question
    setRevealed(false);
    setSelectedAnswer('');
    setFrInput('');
  }, [correctAnswer]);

  const handleMCSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleSubmit = () => {
    const userAnswer = questionType === 'mc' ? selectedAnswer : frInput.trim();
    const correct = userAnswer.toLowerCase() === correctAnswer.toLowerCase();
    onAnswer(correct, questionType);
    setRevealed(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !revealed) {
      handleSubmit();
    }
    if (e.key === ' ' && !revealed) {
      e.preventDefault();
      onPlayAudio();
    }
  };

  return (
    <div
      className="max-w-lg mx-auto p-6 border-2 rounded-lg shadow-lg"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Audio play button */}
      <div className="text-center mb-6">
        <button
          onClick={onPlayAudio}
          className="px-6 py-3 text-lg bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300"
          aria-label="Play audio"
        >
          🔊 Play {mode === 'interval' && direction && `(${direction})`}
        </button>
        <p className="text-sm text-gray-600 mt-2">Keyboard: Space to replay</p>
      </div>

      {/* Question area */}
      <div className="mb-6">
        {questionType === 'mc' ? (
          <div className="space-y-2">
            <p className="font-semibold mb-3">Select the {mode === 'note' ? 'color' : 'plant'}:</p>
            {options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleMCSelect(option)}
                disabled={revealed}
                className={`w-full p-3 text-left border-2 rounded-lg transition-colors ${
                  selectedAnswer === option
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                } ${revealed && option === correctAnswer ? 'bg-green-100 border-green-500' : ''} ${
                  revealed && option === selectedAnswer && option !== correctAnswer
                    ? 'bg-red-100 border-red-500'
                    : ''
                }`}
                aria-label={`Option ${idx + 1}: ${option}`}
              >
                {option}
              </button>
            ))}
          </div>
        ) : (
          <div>
            <label htmlFor="fr-input" className="block font-semibold mb-2">
              Type the {mode === 'note' ? 'color' : 'plant'} name:
            </label>
            <input
              id="fr-input"
              type="text"
              value={frInput}
              onChange={(e) => setFrInput(e.target.value)}
              disabled={revealed}
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="Your answer..."
              autoFocus
            />
          </div>
        )}
      </div>

      {/* Submit button */}
      {!revealed && (
        <button
          onClick={handleSubmit}
          disabled={questionType === 'mc' ? !selectedAnswer : !frInput.trim()}
          className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed focus:ring-4 focus:ring-green-300"
        >
          Submit
        </button>
      )}

      {/* Reveal area */}
      {revealed && (
        <div className="mt-6 p-4 border-2 rounded-lg bg-gray-50">
          <p className="text-lg font-bold mb-2">
            {(questionType === 'mc' ? selectedAnswer : frInput.trim()).toLowerCase() === correctAnswer.toLowerCase()
              ? '✓ Correct!'
              : '✗ Incorrect'}
          </p>
          <div className="flex items-center gap-3">
            <p className="text-lg">
              Answer: <span className="font-bold">{displayLabel}</span>
            </p>
            {mode === 'note' && displayColor && (
              <div
                className="w-8 h-8 rounded border-2 border-gray-400"
                style={{ backgroundColor: displayColor }}
                aria-label={`Color: ${displayLabel}`}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
