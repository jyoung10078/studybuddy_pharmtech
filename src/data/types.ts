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
    tolerance: number;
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
  errorField?: string;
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
