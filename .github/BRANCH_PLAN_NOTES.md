# Notes Core Branch Plan

## Objective
Create a minimal, working Notes mode focused on core functionality: audio playback + quiz interaction.

## Goals

### Core Features (MVP)
- [ ] Note audio playback with Tone.js
- [ ] Single pitch class recognition (C, D, E, F, G, A, B + sharps)
- [ ] Multiple choice question format
- [ ] Free response question format
- [ ] Basic session flow (10 questions)
- [ ] Session results/summary

### Note Configuration
- [ ] Default color mapping (12-hue wheel)
- [ ] Octave variation/jitter
- [ ] Play/replay controls
- [ ] Keyboard shortcuts (Space = replay)

### Data & State
- [ ] Local storage via Dexie
- [ ] Basic ELO tracking
- [ ] Session history
- [ ] Streak tracking

### Simplified Scope
- **No intervals** - Notes only
- **No customization UI** - Use defaults
- **No settings page** - Keep it simple
- **No fancy animations** - Functional first

## Technical Approach
- Reuse existing audio/note.ts
- Simplified QuizCard component
- Single route: /notes or /play
- Minimal styling (functional, not fancy)

## File Structure
```
app/
  notes/
    page.tsx          # Main notes training page
src/
  audio/
    note.ts           # ✅ Already exists
  data/
    colors.ts         # ✅ Already exists
  store/
    storagePort.ts    # ✅ Already exists
    useMastery.ts     # ✅ Already exists
  components/
    NoteQuiz.tsx      # New: simplified quiz component
```

## Success Criteria
- ✅ Can play a note
- ✅ Can answer with MC or FR
- ✅ Can complete a 10-question session
- ✅ Progress is saved locally
- ✅ Works reliably without bugs

## Out of Scope
- Interval training
- Mapping customization
- Advanced scheduling
- Social features
- Backend integration
