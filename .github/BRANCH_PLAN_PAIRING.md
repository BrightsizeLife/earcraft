# Notes Pairing Branch Plan

## Objective
Add Learning/Pairing flow for Notes and enable dual-answer quizzes (letter + symbol).

## Completed Features

### Data Layer
- ✅ Enhanced `NOTE_MAP` in src/data/colors.ts with symbol IDs
- ✅ Created src/data/symbols.ts with 12 unique symbol definitions
- ✅ Created 12 placeholder SVG files in public/symbols/notes/

### Mastery System
- ✅ Extended `MasteryRecord` with exposure tracking
- ✅ Added separate ELO buckets: `elo_letter`, `elo_symbol`, `elo_dual`
- ✅ Added `exposures` field to track pairing mode completions
- ✅ Added `incrementExposures()` and `getExposures()` methods

### Scheduler
- ✅ Updated `pickNextConcept()` to gate notes with `exposures >= 3`
- ✅ Updated `generateSession()` to support mode parameter

### Pairing Mode
- ✅ Created app/learn/notes/page.tsx
- ✅ 12-item shuffled loop through all notes
- ✅ Play audio with octave jitter
- ✅ Display BIG letter + symbol
- ✅ Keyboard support (Space = replay, Enter = next)
- ✅ Exposure counter increments on each note

## Pending Work (Future PRs)

### Quiz Enhancements (Not in this PR)
- ⏳ Update app/play/[mode]/page.tsx for Single/Dual mode selector
- ⏳ Single mode: pick either Letter OR Symbol (50/50)
- ⏳ Dual mode: require both answers, partial credit
- ⏳ Different K-factors: K=24 for Single, K=48 for Dual
- ⏳ Update QuizCard component for dual-answer UI

### Testing
- ⏳ Add tests for dual K-factor
- ⏳ Add tests for exposure gating logic

## Current State
This PR establishes the **foundation** for note-symbol pairing:
- Data structures are in place
- Pairing mode is fully functional
- Exposure tracking works
- Scheduler respects exposure requirements

## Next Steps
1. Merge this PR to establish the pairing mode
2. Create follow-up PR for quiz enhancements (Single/Dual modes)
3. Create follow-up PR for dual-answer QuizCard component

## File Changes
- Modified: src/data/colors.ts (+16 lines)
- Created: src/data/symbols.ts (18 lines)
- Created: 12 × SVG files (~3 lines each = 36 lines)
- Modified: src/store/storagePort.ts (+5 lines)
- Modified: src/store/useMastery.ts (+19 lines)
- Modified: src/scheduler/picker.ts (+20 lines)
- Created: app/learn/notes/page.tsx (176 lines)

**Total: ~290 lines of changes**
