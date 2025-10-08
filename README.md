# 🎵 Earcraft

Musical ear training app with customizable note and interval mappings.

## Features

- 🎨 **Note Training** - Associate pitches with colors
- 🌿 **Interval Training** - Learn intervals with plant mnemonics
- 🧠 **Smart Scheduling** - ELO-based spaced repetition
- ⚙️ **Customizable** - Edit mappings and import/export presets
- 💾 **Local Storage** - All data saved in IndexedDB
- ⌨️ **Keyboard Support** - Space to replay, Enter to submit

## Getting Started

```bash
# Get on the feature branch
git checkout feat/phase1-notes-intervals

# Install dependencies
npm install

# (Optional) If Playwright is used later, grab its browsers
npx playwright install

# Start dev server
npm run dev
```

Visit `http://localhost:3000` to start training!

## Project Structure

```
app/                    # Next.js app router
  play/[mode]/         # Training sessions (note/interval)
  settings/[type]/     # Mapping editor
src/
  audio/               # Tone.js playback
  data/                # Default mappings (colors, plants)
  store/               # Zustand stores + Dexie storage
  scheduler/           # ELO + spaced repetition
  components/          # React components
  __tests__/           # Vitest tests
```

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run test     # Run Vitest tests
npm run lint     # Run Next.js linter
```

## Architecture Notes

- **Storage Layer**: `StoragePort` interface abstracts Dexie implementation
- **Future Backend**: Easy migration to Supabase by swapping port
- **ELO System**: K=24 for multiple choice, K=48 for free response
- **Scheduling**: 80/20 split between due items and weak concepts

## Phase 1 Scope

- ✅ Notes + Intervals only
- ✅ Local storage
- ✅ Two presets (Colors, Plants)
- ✅ MC + FR question types
- ✅ 10-card sessions

See [CLAUDE.md](./CLAUDE.md) for development guidelines.
