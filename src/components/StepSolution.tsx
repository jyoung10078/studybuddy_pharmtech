import { MathStep } from "@/data/types";

interface StepSolutionProps {
  steps: MathStep[];
}

export default function StepSolution({ steps }: StepSolutionProps) {
  return (
    <div className="mt-4 rounded-lg border border-slate-200 overflow-hidden">
      <div className="bg-slate-50 px-4 py-2 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
          Step-by-Step Solution
        </h3>
      </div>
      <ol className="divide-y divide-slate-200">
        {steps.map((step, index) => (
          <li key={index} className="px-4 py-3 flex items-start gap-4 bg-white even:bg-slate-50">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-700 mb-1">{step.label}</p>
              <code className="block text-sm bg-slate-100 text-slate-800 rounded px-2 py-1 font-mono break-all">
                {step.expression}
              </code>
              {step.result && (
                <p className="mt-1 text-sm text-slate-600">
                  <span className="font-medium">Result:</span> {step.result}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
