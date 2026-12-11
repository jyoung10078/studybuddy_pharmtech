# Implementation Plan: Study Buddy UI

## Overview

This plan builds the Study Buddy Next.js application in nine sequential waves, from project bootstrap through each study mechanic to final polish. Each wave ends with a checkpoint task. Optional tasks are marked with `*`.

## Tasks

### Wave 0 — Project Bootstrap

- [x] 1. Scaffold the Next.js 14 project
  - [x] 1.1 Run `npx create-next-app@latest` with `--typescript`, `--tailwind`, `--app`, `--src-dir` flags in the workspace root
    _Requirements: 1.4_
  - [x] 1.2 Remove default Next.js boilerplate (default page content, default globals CSS rules) while keeping the layout shell
    _Requirements: 1.4_
  - [x] 1.3 Verify the dev server starts and the root route renders without errors
    _Requirements: 1.1_

---

### Wave 1 — Shared Layout and Data Types

- [ ] 2. Implement the shared layout shell and TypeScript data interfaces
  - [-] 2.1 Create `src/components/NavBar.tsx` — renders the "Study Buddy" app name and a home link
    _Requirements: 1.4_
  - [~] 2.2 Update `src/app/layout.tsx` to import and render `NavBar` and apply a desktop-first body wrapper
    _Requirements: 1.4_
  - [~] 2.3 Create `src/data/types.ts` with all TypeScript interfaces: `Flashcard`, `FlashcardField`, `MathStep`, `MathProblemTemplate`, `SigEntry`, `LawRulePair`, `LawRuleCell`, `AnswerChoice`, `CaseVignette`
    _Requirements: 7.2_
  - [~] 2.4 Checkpoint: confirm TypeScript compilation passes (`tsc --noEmit`) and NavBar renders on every route
    _Requirements: 1.4, 7.2_

---

### Wave 2 — Mock Data Layer

- [ ] 3. Populate all five mock data modules (minimum 10 entries each)
  - [~] 3.1 Create `src/data/pharmacology.ts` — 10+ `Flashcard` entries covering brand/generic/class/indication
    _Requirements: 7.1, 7.3_
  - [~] 3.2 Create `src/data/math.ts` — 10+ `MathProblemTemplate` objects with parameterized `generateProblem()` functions
    _Requirements: 7.1, 7.3, 3.2_
  - [~] 3.3 Create `src/data/sig.ts` — 10+ `SigEntry` objects; at least 3 must be `variant: 'spot-error'`
    _Requirements: 7.1, 7.3, 4.5_
  - [~] 3.4 Create `src/data/federal-law.ts` — 10+ `LawRulePair` entries covering controlled substance schedules, DEA form requirements, and refill limits
    _Requirements: 7.1, 7.3, 5.6_
  - [~] 3.5 Create `src/data/case-vignettes.ts` — 10+ `CaseVignette` entries; each must have exactly 4 `AnswerChoice` objects with one `isCorrect: true`
    _Requirements: 7.1, 7.3, 6.2_
  - [~] 3.6 Checkpoint: `tsc --noEmit` passes; each data file exports its array with the correct inferred type
    _Requirements: 7.4_

---

### Wave 3 — Dashboard

- [ ] 4. Build the Dashboard home page
  - [~] 4.1 Create `src/components/MechanicCard.tsx` — accepts `title`, `description`, `icon`, `href`; renders as a Next.js `<Link>` card with hover state
    _Requirements: 1.3_
  - [~] 4.2 Implement `src/app/page.tsx` — renders five `MechanicCard` instances in a grid pointing to the five study routes
    _Requirements: 1.1, 1.2, 1.3_
  - [~] 4.3 Checkpoint: visiting `/` shows all five cards; clicking each navigates to the correct route
    _Requirements: 1.1, 1.2_

---

### Wave 4 — Pharmacology Flashcard

- [ ] 5. Build the Pharmacology Flashcard mechanic
  - [~] 5.1 Create `src/components/FlipCard.tsx` — CSS flip animation using `perspective` and `rotateY`; accepts `front` and `back` slots
    _Requirements: 2.4_
  - [~] 5.2 Create `src/components/ProgressBar.tsx` — displays `current / total` as a progress bar and label
    _Requirements: 2.6_
  - [~] 5.3 Implement `src/app/study/pharmacology/page.tsx` with setup screen (pick hidden field), session screen (FlipCard + ProgressBar + navigation buttons), and complete screen (restart option)
    _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7_
  - [~] 5.4 Checkpoint: full user flow — pick a field, flip cards, reach complete screen, restart
    _Requirements: 2.3, 2.7_

---

### Wave 5 — Pharmacy Math Generator

- [ ] 6. Build the Math Problem Generator mechanic
  - [~] 6.1 Create `src/components/StepSolution.tsx` — renders a `MathStep[]` as a numbered dimensional analysis breakdown
    _Requirements: 3.5_
  - [~] 6.2 Implement `src/app/study/math/page.tsx` with generate button, problem display, numeric input, submit logic (correct/incorrect within tolerance), "Show Solution" reveal, and inline validation error for non-numeric input
    _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_
  - [~] 6.3 Checkpoint: generate 3 problems, submit correct and incorrect answers, verify solution reveal
    _Requirements: 3.4, 3.5_

---

### Wave 6 — Sig & Order Entry Decoder

- [ ] 7. Build the Sig Decoder mechanic
  - [~] 7.1 Create `src/components/SigLabel.tsx` — renders a styled mock prescription label; highlights the erroneous field when `variant === 'spot-error'`
    _Requirements: 4.2, 4.5_
  - [~] 7.2 Implement `src/app/study/sig/page.tsx` with decode variant (user types translation → submit → reveal correct answer side-by-side → self-grade with "Got it" / "Missed it" buttons) and spot-error variant (user clicks a field on the label to identify the error → reveal explanation)
    _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_
  - [~] 7.3 Checkpoint: walk through one decode entry and one spot-error entry end-to-end
    _Requirements: 4.3, 4.5_

---

### Wave 7 — Federal Law Drills

- [ ] 8. Build the Federal Law Comparison Drills mechanic
  - [~] 8.1 Create `src/components/RulePairGrid.tsx` — two-column table; blank cells render as inputs; before comparison normalize inputs with `.toLowerCase().trim()`; correct/incorrect feedback appears inline after submission
    _Requirements: 5.2, 5.3, 5.4_
  - [~] 8.2 Implement `src/app/study/federal-law/page.tsx` displaying one `LawRulePair` at a time; "Next Drill" enabled only when all blanks are answered
    _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_
  - [~] 8.3 Checkpoint: answer all blanks in two drills, verify "Next Drill" button appears and advances correctly
    _Requirements: 5.4, 5.5_

---

### Wave 8 — Case Vignette

- [ ] 9. Build the Case Vignette mechanic
  - [~] 9.1 Create `src/components/VignetteCard.tsx` — scenario stem + four answer buttons; after selection all buttons flip to green/red with per-choice explanations
    _Requirements: 6.2, 6.3, 6.4_
  - [~] 9.2 Implement `src/app/study/case-vignette/page.tsx` with one `VignetteCard` at a time, "Next" button after answering, and summary screen (correct count + percentage) after all vignettes
    _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6_
  - [~] 9.3 Checkpoint: answer 3 vignettes, verify correct/incorrect highlighting, reach summary screen
    _Requirements: 6.4, 6.6_

---

### Wave 9 — Polish and Final Verification

- [ ] 10. Final cross-cutting tasks
  - [~] 10.1 Add empty-state fallback rendering to each page (displayed when the data array is empty)
    _Requirements: 7.4_
  - [~] 10.2 Review all pages at 1280 px and 1440 px viewport widths; fix any layout overflow
    _Requirements: 1.4_
  - [~] 10.3 Run `tsc --noEmit` and resolve any remaining type errors
    _Requirements: 7.2_
  - [~] 10.4 Write a Vitest + React Testing Library integration test for the Pharmacology Flashcard full user flow
    _Requirements: 2.3, 2.4, 2.5, 2.7_
  - [~] 10.5 Write a Vitest property test for `MathProblemTemplate` answer self-consistency: for any generated problem, the recomputed result must be within `tolerance` of `answer`
    _Requirements: 3.2, 3.4_

## Notes

- Waves 4–8 are independent of each other and can run in parallel once Wave 3 (Dashboard) is complete.
- Checkpoint tasks (x.4 / x.3 pattern) must pass before the next wave starts.
- Optional tasks (marked `*`) do not block the dependency graph.
- The orchestrator agent should validate TypeScript compilation at every checkpoint before dispatching the next wave.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3", "2.4"] },
    { "id": 2, "tasks": ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6"] },
    { "id": 3, "tasks": ["4.1", "4.2", "4.3"] },
    { "id": 4, "tasks": ["5.1", "5.2", "5.3", "5.4"] },
    { "id": 5, "tasks": ["6.1", "6.2", "6.3"] },
    { "id": 6, "tasks": ["7.1", "7.2", "7.3"] },
    { "id": 7, "tasks": ["8.1", "8.2", "8.3"] },
    { "id": 8, "tasks": ["9.1", "9.2", "9.3"] },
    { "id": 9, "tasks": ["10.1", "10.2", "10.3", "10.4", "10.5"] }
  ]
}
```
