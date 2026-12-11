'use client';

import React from 'react';
import { CaseVignette } from '@/data/types';

interface VignetteCardProps {
  vignette: CaseVignette;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const LABELS = ['A', 'B', 'C', 'D'];

export default function VignetteCard({ vignette, selectedId, onSelect }: VignetteCardProps) {
  const answered = selectedId !== null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Scenario */}
      <p className="mb-6 text-lg font-medium leading-relaxed text-slate-800">
        {vignette.scenario}
      </p>

      {/* Answer choices */}
      <div className="flex flex-col gap-4">
        {vignette.choices.map((choice, index) => {
          const label = LABELS[index] ?? String(index + 1);
          let buttonClass =
            'flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left transition-colors';

          if (!answered) {
            buttonClass +=
              ' border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer';
          } else if (choice.isCorrect) {
            buttonClass += ' border-green-500 bg-green-100 text-green-900 cursor-default';
          } else {
            buttonClass += ' border-red-400 bg-red-100 text-red-900 cursor-default';
          }

          return (
            <div key={choice.id}>
              <button
                onClick={() => {
                  if (!answered) onSelect(choice.id);
                }}
                disabled={answered}
                className={buttonClass}
                aria-pressed={selectedId === choice.id}
              >
                {/* Label badge */}
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-sm font-semibold">
                  {label}
                </span>

                {/* Choice text + icon */}
                <span className="flex-1 text-sm leading-snug">{choice.text}</span>

                {answered && (
                  <span className="ml-2 shrink-0 text-lg font-bold">
                    {choice.isCorrect ? '✓' : '✗'}
                  </span>
                )}
              </button>

              {/* Explanation (shown after selection) */}
              {answered && (
                <div className="mt-1 rounded-b-lg border border-t-0 border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  {choice.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
