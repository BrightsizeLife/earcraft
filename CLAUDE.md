# CLAUDE.md  
_Earcraft: Adaptive Ear-Training App_

---

## Project North Star
**Outcome:** Build an adaptive ear-training web app (“Earcraft”) that helps users develop relative and absolute pitch through interactive audio–visual mapping.  
**Guardrails:**  
- No user PII stored; local-first via IndexedDB (Dexie).  
- Cost/time: local dev only; one PR per stage ≤150 LOC.  
- Tools: Next.js + TypeScript + Tone.js + Zustand + Dexie.  
- Accessibility: keyboard navigation, color-blind palettes, captions on reveal.

---

## Repo Layout & Naming

```
earcraft/
├── app/                 # Next.js routes
│   └── play/[mode]/     # Session screens (note, interval, chord)
├── src/
│   ├── audio/           # Tone.js helpers
│   ├── data/            # default mappings, themes
│   ├── store/           # Zustand slices
│   ├── scheduler/       # elo + spaced rep logic
│   ├── components/      # UI components
│   └── utils/           # misc helpers
├── public/              # icons, samples
├── docs/                # this file + project docs
└── tests/               # vitest + playwright
```

Artifacts timestamp: **YYYYmmdd_HHMMSS**  
Never overwrite; append or snapshot drift.

---

## Agentic Work Cycle (must follow)
**Plan → Execute → Summarize → Pause**

- ≤150 LOC or ≤2 files per batch.  
- Always print created paths, line counts, and a diff summary.  
- Use `--dryrun` flag where available before writing.  
- Stop and pause after every gate for review approval.

---

## Data Contracts
| Folder | Purpose | Rules |
|---------|----------|-------|
| `data/raw/` | audio assets, mappings JSON | append-only |
| `data/processed/` | derived or user-saved mappings | timestamped filenames |
| `store/` | in-memory & Dexie persistence | schema-checked via Zod |
| `logs/` | session logs, ELO updates | include timestamp + row counts |

---

## Stage Gates & Tests

### Gate 0 – Init
- ✅ Next.js + TypeScript skeleton created  
- ✅ Tailwind configured  
- ✅ Tone.js test sound plays  

### Gate 1 – Notes Mode
- Note → Color mapping (12 hues)  
- MC + Free Recall functional  
- Octave jitter verified (±2)  
- Data saved locally (Dexie)

### Gate 2 – Interval Mode
- Interval generator (0–12 st, ↑/↓)  
- Theme preset “Plants”  
- MC + FR scoring parity (×2.5 multiplier for FR)

### Gate 3 – Scheduler
- ELO + spaced-rep working  
- Weakest 3 concepts prioritized  
- Logs: streaks, accuracy %

### Gate 4 – UI & Accessibility
- Keyboard + screen-reader OK  
- Color-blind mode toggle  
- End-session summary visible

### Gate 5 – Review & Merge
- Smoke test all routes  
- Print artifact paths + timestamps  
- Pause for maintainer approval

---

## Logging Requirements (each script)
```
[stage] input → output
rows_in, rows_out
elapsed_sec
warnings (if any)
artifact_path
```

---

## Risk Gates

| Level | Description | Approvals |
|--------|--------------|------------|
| **Low** | Text/UI tweaks, doc edits | 1 reviewer |
| **Medium** | Schema or storage change | 1 reviewer + smoke tests |
| **High** | Audio engine or algorithm updates | design note + dry-run + approval |

Rollback: revert to prior timestamped artifact.  

---

## Git Workflow
- Branch names: `feat/*`, `fix/*`, `refactor/*`, `exp/*`  
- PRs tagged `gate-1`, `gate-2`, …  
- Draft PR until ChatGPT review passes.  
- Merge only after explicit “✅ Approved” comment.  
- Use `docs/RISKLOG.md` for any high-risk changes.

---

## Quick Commands (examples)
```bash
# dev server
npm run dev

# run vitest unit tests
npm run test

# e2e via playwright
npx playwright test

# run specific stage
npm run stage:1  # or 2,3,...

# build
npm run build
```

---

## Reusable Prompts

### `/init`
> Create Next.js + TS skeleton with Tone.js, Zustand, Dexie.  
> Add Tailwind and print structure summary.

### `/note-mode`
> Implement Note mode: audio gen, color mapping, MC + FR UI, scoring, Dexie save.

### `/interval-mode`
> Add Interval mode with 0–12 semitones, “Plants” theme, arrow direction.

### `/scheduler`
> Add ELO + spaced-rep picker; include vitest tests.

### `/ui-accessibility`
> Final polish: color-blind toggle, keyboard support, summary screen.

### `/release`
> Smoke test, print artifact list, create tag `gate-5-release-YYYYmmdd_HHMMSS`.

---

## Additional Guidelines
- All text visible to user must pass `aria-label` accessibility check.  
- Keep audio latency < 60 ms (preload samples).  
- Avoid global state side effects; use Zustand slices.  
- Always show mapping labels on answer reveal.  
- Color and visual themes must be user-editable (JSON-based).

---

## Communication Protocol
After each batch:
1. Print **Summary** block (files changed, line count, elapsed sec).  
2. List **Next Steps** (≤3 bullets).  
3. **Pause** and wait for review.  
Never chain multiple gates in one run.

---

## Approval Chain
- **Product lead:** Derek DeBellis  
- **Architect/Reviewer:** ChatGPT (GPT-5)  
- **Executor:** Claude Code  

All merges require ChatGPT “✅ Gate X Approved”.

---

## Quick Start Summary for Claude Code
1. Read this file before running any stage.  
2. Work in branch `feat/phase1-notes-intervals`.  
3. Execute one stage gate at a time (0→5).  
4. Log everything.  
5. Pause after summary for review.  

---

### Purpose Recap
This document defines the operating manual for **Claude Code** on the **Earcraft** project — ensuring every build step is small, testable, and reviewable while keeping user data local and the creative focus on linking sound, color, and imagery to build the “power of ear.”
