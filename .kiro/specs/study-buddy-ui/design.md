# Design Document

## Overview

Study Buddy is a Next.js 14 (App Router) application with TypeScript and Tailwind CSS. All five study mechanics run entirely client-side against a local mock data module — no backend, no authentication. The application targets desktop browsers (≥1280 px wide) and uses a shared layout shell with a persistent top nav.

A lightweight multi-agent orchestration pattern is used to coordinate the scaffolding and implementation work: an **Orchestrator** agent decomposes the build plan into sub-tasks and delegates them to three specialist subagents (Reviewer, Planner, Executor). This is expressed in `tasks.md` as a wave-based execution graph.

---

## Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | Next.js 14 App Router | File-based routing, layouts, RSC support; widely adopted |
| Language | TypeScript | Type-safe data models required by Req 7.2 |
| Styling | Tailwind CSS | Utility-first; fast to build consistent desktop UI |
| State | React `useState` / `useReducer` (per-page) | No cross-page session state needed; keeps it simple |
| Data | Local TS modules in `src/data/` | Satisfies Req 7; trivially swappable for an API later |
| Animation | CSS `perspective` + `rotateY` transform | Flip-card effect without a library dependency |
| Math evaluation | Pure JS arithmetic in template functions | Avoids a CAS library; sufficient for dimensional analysis |

---

## Architecture

```mermaid
graph TD
  A[Browser] --> B[Next.js App Router]
  B --> C[RootLayout — top nav, global styles]
  C --> D[/ Dashboard page]
  C --> E[/study/pharmacology]
  C --> F[/study/math]
  C --> G[/study/sig]
  C --> H[/study/federal-law]
  C --> I[/study/case-vignette]

  E --> J[src/data/pharmacology.ts]
  F --> K[src/data/math.ts]
  G --> L[src/data/sig.ts]
  H --> M[src/data/federal-law.ts]
  I --> N[src/data/case-vignettes.ts]
```

All pages under `/study/*` are client components (`'use client'`) because they manage interactive state. The root layout and dashboard are server components.

---

## Project Structure

```
studybuddy_pharmtech/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # RootLayout — persistent nav
│   │   ├── page.tsx                # Dashboard (/)
│   │   └── study/
│   │       ├── pharmacology/
│   │       │   └── page.tsx
│   │       ├── math/
│   │       │   └── page.tsx
│   │       ├── sig/
│   │       │   └── page.tsx
│   │       ├── federal-law/
│   │       │   └── page.tsx
│   │       └── case-vignette/
│   │           └── page.tsx
│   ├── components/
│   │   ├── NavBar.tsx
│   │   ├── MechanicCard.tsx        # Dashboard card
│   │   ├── ProgressBar.tsx
│   │   ├── FlipCard.tsx
│   │   ├── StepSolution.tsx        # Dimensional analysis reveal
│   │   ├── SigLabel.tsx            # Mock prescription label
│   │   ├── RulePairGrid.tsx        # Side-by-side law comparison
│   │   └── VignetteCard.tsx
│   └── data/
│       ├── types.ts                # Shared TypeScript interfaces
│       ├── pharmacology.ts
│       ├── math.ts
│       ├── sig.ts
│       ├── federal-law.ts
│       └── case-vignettes.ts
├── public/
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

---

## Components and Interfaces

### NavBar

Persistent header rendered by `RootLayout`. Displays the app name "Study Buddy" and links to the Dashboard.

### MechanicCard

Props: `title: string`, `description: string`, `icon: React.ReactNode`, `href: string`  
Rendered as a Next.js `<Link>` wrapping a styled card. Used on the Dashboard to satisfy Req 1.1–1.3.

### FlipCard (`/study/pharmacology`)

Client component. Maintains `flipped: boolean` state.  
Front face: shows the visible fields. Back face: reveals the hidden field.  
CSS `perspective` + `rotateY(180deg)` transition produces the flip animation.

### StepSolution (`/study/math`)

Receives a `steps: { label: string; expression: string; result: string }[]` array and renders each step sequentially. Shown only after the user clicks "Show Solution" (Req 3.5).

### SigLabel (`/study/sig`)

Renders a styled mock prescription label with fields: patient name, prescriber, drug, quantity, and Sig string. The Sig string is visually prominent. In `spot-error` variant, all fields are clickable — clicking a field highlights it as the user's selection. The correct erroneous field is revealed after submission (Req 4.5).

### RulePairGrid (`/study/federal-law`)

Renders two columns (left rule, right rule) with shared row labels. Blank cells are replaced with `<input>` fields until answered. Before comparison, both user input and correct answer are normalized (`.toLowerCase().trim()`). Correct/incorrect feedback appears inline (Req 5.2–5.4).

### VignetteCard (`/study/case-vignette`)

Renders scenario stem + four labeled answer buttons. After selection, all buttons update to show correct (green) / incorrect (red) state and explanations expand below each choice (Req 6.3–6.4).

---

## Data Models

Defined in `src/data/types.ts`:

```typescript
export interface Flashcard {
  id: string;
  brandName: string;
  genericName: string;
  drugClass: string;
  indication: string;
}

export type FlashcardField = 'brandName' | 'genericName' | 'drugClass' | 'indication';

export interface MathStep {
  label: string;
  expression: string;
  result: string;
}

export interface MathProblemTemplate {
  id: string;
  generateProblem: () => {
    statement: string;
    answer: number;
    tolerance: number;   // acceptable ± rounding error
    unit: string;
    steps: MathStep[];
  };
}

export interface SigEntry {
  id: string;
  sig: string;
  plainEnglish: string;
  abbreviations: { abbr: string; meaning: string }[];
  variant: 'decode' | 'spot-error';
  errorField?: string;   // which field has the error (spot-error variant)
  errorExplanation?: string;
}

export interface LawRuleCell {
  label: string;
  value: string;
}

export interface LawRulePair {
  id: string;
  title: string;
  leftHeading: string;
  rightHeading: string;
  rows: { rowLabel: string; left: LawRuleCell; right: LawRuleCell }[];
}

export interface AnswerChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface CaseVignette {
  id: string;
  scenario: string;
  choices: AnswerChoice[];
}
```

---

## Page-Level State Machines

### Pharmacology Flashcard

```
SETUP → (user picks hidden field) → IN_SESSION → (last card viewed) → COMPLETE
  IN_SESSION: { currentIndex, flipped }
  COMPLETE: → restart resets to IN_SESSION at index 0
```

### Math Generator

```
IDLE → (generate) → PROBLEM_ACTIVE → (submit) → ANSWERED
  ANSWERED: (generate new) → PROBLEM_ACTIVE
  PROBLEM_ACTIVE: (show solution) → reveals StepSolution, stays in PROBLEM_ACTIVE
```

### Sig Decoder

```
QUESTION → (submit) → REVEALED (shows correct answer + self-grade buttons) → (self-grade) → NEXT / DONE
```

The `spot-error` variant replaces the text input with clickable label fields; the flow is otherwise the same.

### Federal Law Drills

```
DRILL_ACTIVE → (all blanks answered) → DRILL_COMPLETE → (next drill) → DRILL_ACTIVE (or SET_DONE)
```

### Case Vignette

```
UNANSWERED → (select choice) → ANSWERED → (next) → UNANSWERED (or SUMMARY)
```

---

## Error Handling

| Scenario | Handling |
|----------|----------|
| Non-numeric math answer | Inline error message; form does not submit (Req 3.6) |
| Empty text submission (Sig) | Inline validation; submission blocked |
| Mock data array empty | Each page renders a "No content available" fallback message |
| Navigation to unknown route | Next.js default 404 page |

---

## Testing Strategy

Because this is a UI-heavy application with side-effect-only interactions (clicks, input, navigation) and no algorithmic invariants beyond math answer evaluation, **property-based testing is not the primary fit**. The recommended strategy is:

- **Component tests** (Vitest + React Testing Library): render each component with representative props and assert on visible output and user interactions
- **Integration tests** (Vitest + RTL): render each full study mechanic page with mock data and walk through the user flow (e.g., flip a card, submit an answer, advance to next)
- **Snapshot tests**: NavBar, MechanicCard, and other pure-display components
- **Manual smoke test**: visit each of the six routes and verify the core interaction path

Math answer evaluation (`generateProblem` tolerance check) is the one area where a small property test adds value: for any generated problem, the correct answer computed by the template must fall within its own declared tolerance. This is noted as an optional task in `tasks.md`.

---

## Multi-Agent Orchestration

The implementation is structured as a **wave-based agent execution plan** in `tasks.md`. The three roles map to Kiro's task execution model:

- **Orchestrator**: reads the full spec, owns the dependency graph, dispatches waves
- **Reviewer subagent**: validates each completed wave against requirements before the next wave starts
- **Planner subagent**: breaks any ambiguous task into concrete file-level steps
- **Executor subagent**: writes code, runs installs, confirms the dev server starts

Practically, this is expressed as ordered task waves in `tasks.md` with explicit checkpoint tasks (marked `_checkpoint_`) between waves. Each checkpoint task is: "Verify the previous wave's output compiles and matches the relevant acceptance criteria before proceeding."

---

## Correctness Properties

### Property 1: Math Answer Self-Consistency

For any problem instance produced by any `MathProblemTemplate.generateProblem()`, re-evaluating the final step's arithmetic must yield a value within the declared `tolerance` of the recorded `answer`.

```
∀ template ∈ mathTemplates:
  let p = template.generateProblem()
  |recompute(p.steps) − p.answer| ≤ p.tolerance
```

**Validates: Requirements 3.2, 3.4**

All other interactions (card flips, Sig submission, law drills, vignette selection) are side-effect UI behaviors best covered by React Testing Library integration tests rather than property tests.
