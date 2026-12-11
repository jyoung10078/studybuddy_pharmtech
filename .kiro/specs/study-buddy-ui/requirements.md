# Requirements Document

## Introduction

Study Buddy helps future Pharmacy Technicians prepare for the PTCB exam. It provides five study mechanics mapped to the five PTCB question archetypes, runs on mock data with no backend, requires no authentication, and targets desktop browsers.

## Requirements

### Requirement 1: Dashboard / Home Screen

**User Story:** As a student, I want a home screen that shows all available study modes so I can quickly navigate to the type of practice I need.

#### Acceptance Criteria

1.1 THE Study Buddy application SHALL display a Dashboard page at the root route (`/`) listing all five study mechanics as navigable cards.

1.2 WHEN a user clicks a study mechanic card, THE Study Buddy application SHALL navigate the user to the corresponding study mechanic route.

1.3 THE Study Buddy application SHALL display the name, a short description, and an icon or illustration for each study mechanic card on the Dashboard.

1.4 THE Study Buddy application SHALL apply a consistent desktop-first layout across all pages with a persistent top navigation bar showing the application name.

---

### Requirement 2: Direct Pharmacology Flashcard

**User Story:** As a student, I want to practice drug names by flipping through flashcards that hide and reveal Brand name, Generic name, Drug Class, and Indication so I can memorize key associations.

#### Acceptance Criteria

2.1 THE Study Buddy application SHALL provide a Flashcard study mechanic at the route `/study/pharmacology`.

2.2 THE Study Buddy application SHALL load a deck of flashcard mock data, where each card contains Brand Name, Generic Name, Drug Class, and Indication fields.

2.3 WHEN a user starts a flashcard session, THE Study Buddy application SHALL present one card at a time with a configurable hidden field (selected before the session begins); the hidden field selection SHALL be locked for the duration of the session and can only be changed by restarting.

2.4 WHEN a user clicks the card or a "Reveal" button, THE Study Buddy application SHALL flip the card and display the hidden field.

2.5 WHEN a user advances to the next card, THE Study Buddy application SHALL display the subsequent card with the same hidden-field configuration and reset to the hidden state.

2.6 THE Study Buddy application SHALL display a progress indicator showing the current card number and total deck size.

2.7 WHEN the last card in the deck has been viewed, THE Study Buddy application SHALL display a session-complete message and offer an option to restart the deck.

---

### Requirement 3: Pharmacy Math Problem Generator

**User Story:** As a student, I want to solve randomized pharmacy math problems with step-by-step dimensional analysis guidance so I can build calculation confidence.

#### Acceptance Criteria

3.1 THE Study Buddy application SHALL provide a Math Problem Generator mechanic at the route `/study/math`.

3.2 WHEN a user requests a new problem, THE Study Buddy application SHALL generate a parameterized pharmacy math problem by randomizing numeric values within clinically plausible ranges from a set of problem templates.

3.3 THE Study Buddy application SHALL display the problem statement, unit labels, and an answer input field.

3.4 WHEN a user submits an answer, THE Study Buddy application SHALL evaluate the submission against the calculated correct answer within the problem's declared tolerance value and indicate whether it is correct or incorrect.

3.5 WHEN the user requests to see the solution, THE Study Buddy application SHALL reveal a step-by-step dimensional analysis breakdown showing each conversion step and the final answer.

3.6 IF a user submits a non-numeric value, THEN THE Study Buddy application SHALL display an inline validation error and SHALL NOT evaluate the submission.

---

### Requirement 4: Sig & Order Entry Decoder

**User Story:** As a student, I want to decode mock prescription Sigs and spot errors on a simulated order screen so I can practice interpreting real pharmacy instructions.

#### Acceptance Criteria

4.1 THE Study Buddy application SHALL provide a Sig & Order Entry mechanic at the route `/study/sig`.

4.2 THE Study Buddy application SHALL present a mock prescription label or order entry screen using realistic Sig abbreviations drawn from mock data.

4.3 WHEN a user is presented with a Sig, THE Study Buddy application SHALL prompt the user to type a plain-English translation of the Sig.

4.4 WHEN a user submits a translation, THE Study Buddy application SHALL reveal the correct plain-English translation side-by-side with the user's input, and prompt the user to self-grade their response as correct or incorrect before advancing.

4.5 WHERE a mock order contains an intentional error, THE Study Buddy application SHALL present a "spot the error" variant in which the user clicks the erroneous field on the prescription label before the answer is revealed.

4.6 WHEN an answer is revealed, THE Study Buddy application SHALL display a brief explanation of each abbreviation used in the Sig.

---

### Requirement 5: Federal Law & Thresholds Comparison Drills

**User Story:** As a student, I want to practice distinguishing federal pharmacy law rules side-by-side so I can memorize thresholds, schedules, and form requirements.

#### Acceptance Criteria

5.1 THE Study Buddy application SHALL provide a Federal Law drill mechanic at the route `/study/federal-law`.

5.2 THE Study Buddy application SHALL present pairs of related rules (e.g., C-II vs. C-III–V requirements, DEA Form 222 vs. DEA Form 106) in a side-by-side comparison layout.

5.3 WHEN a user is shown a rule-pair drill, THE Study Buddy application SHALL hide one or more values and prompt the user to fill in the blanks before revealing the correct answers.

5.4 WHEN a user submits an answer for a blank, THE Study Buddy application SHALL normalize both the user input and the correct answer (lowercase, trimmed whitespace) before comparison, then indicate correct or incorrect and reveal the correct value.

5.5 WHEN all blanks in a drill have been answered, THE Study Buddy application SHALL offer a "Next Drill" option to advance to the next rule pair.

5.6 THE Study Buddy application SHALL draw rule-pair content from mock data covering at minimum: controlled substance schedules, DEA form requirements, and refill limits.

---

### Requirement 6: Role-Boundary & Safety Case Vignettes

**User Story:** As a student, I want to read short clinical scenarios and answer multiple-choice questions with per-distractor explanations so I can understand why each wrong answer is wrong.

#### Acceptance Criteria

6.1 THE Study Buddy application SHALL provide a Case Vignette mechanic at the route `/study/case-vignette`.

6.2 THE Study Buddy application SHALL present one case vignette at a time, displaying a scenario stem and four answer choices drawn from mock data.

6.3 WHEN a user selects an answer choice, THE Study Buddy application SHALL reveal whether the selection is correct or incorrect and display an explanation for every answer choice, including why each distractor is wrong.

6.4 THE Study Buddy application SHALL visually distinguish correct answer choices from incorrect choices after the answer is revealed (e.g., green vs. red highlighting).

6.5 WHEN a user advances after answering, THE Study Buddy application SHALL display the next vignette.

6.6 WHEN all vignettes in the set have been completed, THE Study Buddy application SHALL display a session summary showing the number of correct answers and percentage score for the current session only.

---

### Requirement 7: Mock Data Layer

**User Story:** As a developer, I want all study mechanics to draw from a local mock data module so the UI is fully functional without a backend.

#### Acceptance Criteria

7.1 THE Study Buddy application SHALL include a mock data module (e.g., `src/data/`) containing typed data for each study mechanic.

7.2 THE Study Buddy application SHALL define TypeScript interfaces for each data model (Flashcard, MathProblemTemplate, SigEntry, LawRulePair, CaseVignette).

7.3 THE Study Buddy application SHALL include a minimum of 10 mock entries per study mechanic to allow meaningful practice sessions.

7.4 IF the mock data module is updated, THEN THE Study Buddy application SHALL continue to function correctly without changes to any page or component.

---

## Glossary

| Term | Definition |
|------|-----------|
| **Study Buddy** | The application being built |
| **PTCB** | Pharmacy Technician Certification Board, the body that administers the certification exam |
| **Study Mechanic** | A mode-specific UI and interaction pattern designed to help users practice a particular question archetype |
| **Flashcard** | A two-sided card UI that reveals hidden information on user action |
| **Sig** | Latin abbreviation instructions on a prescription (e.g., "1 tab PO QID") |
| **Sig Decoder** | The study mechanic for practicing prescription/order-entry interpretation |
| **Parameterized Problem** | A math problem whose numeric values are randomized on each generation |
| **Dimensional Analysis** | A step-by-step unit-conversion technique used to solve pharmacy math problems |
| **Controlled Substance Schedule** | DEA classification (C-I through C-V) indicating a drug's abuse potential and legal restrictions |
| **Case Vignette** | A short clinical scenario presented to the user as the stem of a role-boundary or safety question |
| **Distractor** | An incorrect answer choice in a multiple-choice question |
| **Mock Data** | Hardcoded or locally generated data used in place of a live API |
| **Session** | A single browser visit; no persistence across sessions is required at this stage |
| **Dashboard** | The application home screen listing all available study mechanics |
