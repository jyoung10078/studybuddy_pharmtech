'use client';

interface SigLabelProps {
  sig: string;
  variant: 'decode' | 'spot-error';
  selectedField: string | null;
  onFieldClick: (field: string) => void;
}

const FIELDS = [
  { key: 'pharmacy', label: 'Rx', value: 'COMMUNITY PHARMACY — 123 Main St' },
  { key: 'patient', label: 'Patient', value: 'John Smith' },
  { key: 'prescriber', label: 'Prescriber', value: 'Dr. Jane Doe, MD' },
  { key: 'drug', label: 'Drug', value: 'Medication' },
  { key: 'qty', label: 'Qty', value: '30' },
] as const;

export default function SigLabel({
  sig,
  variant,
  selectedField,
  onFieldClick,
}: SigLabelProps) {
  const isSpotError = variant === 'spot-error';

  return (
    <div className="bg-white border-2 border-slate-300 rounded-xl shadow-md w-full max-w-lg mx-auto font-mono text-sm">
      {/* Header strip */}
      <div className="bg-slate-800 text-white rounded-t-xl px-4 py-2 text-center text-xs tracking-widest uppercase font-sans font-semibold">
        Prescription Label
      </div>

      <div className="px-5 py-4 flex flex-col gap-2">
        {/* Static fields */}
        {FIELDS.map(({ key, label, value }) => {
          const isSelected = selectedField === key;

          if (isSpotError) {
            return (
              <button
                key={key}
                onClick={() => onFieldClick(key)}
                className={`flex gap-2 items-baseline text-left w-full rounded px-2 py-1 transition-colors
                  hover:bg-yellow-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400
                  ${isSelected ? 'ring-2 ring-yellow-400 bg-yellow-50' : ''}`}
              >
                <span className="text-slate-500 w-24 shrink-0 text-xs uppercase tracking-wide">
                  {label}:
                </span>
                <span className="text-slate-800 font-medium">{value}</span>
              </button>
            );
          }

          return (
            <div key={key} className="flex gap-2 items-baseline px-2 py-1">
              <span className="text-slate-500 w-24 shrink-0 text-xs uppercase tracking-wide">
                {label}:
              </span>
              <span className="text-slate-800 font-medium">{value}</span>
            </div>
          );
        })}

        {/* Divider */}
        <div className="border-t border-dashed border-slate-300 my-1" />

        {/* Sig field — prominent */}
        {isSpotError ? (
          <button
            onClick={() => onFieldClick('sig')}
            className={`flex gap-2 items-baseline text-left w-full rounded px-2 py-1 transition-colors
              hover:bg-yellow-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400
              ${selectedField === 'sig' ? 'ring-2 ring-yellow-400 bg-yellow-50' : ''}`}
          >
            <span className="text-slate-500 w-24 shrink-0 text-xs uppercase tracking-wide">
              Sig:
            </span>
            <span className="text-slate-900 font-bold text-base">{sig}</span>
          </button>
        ) : (
          <div className="flex gap-2 items-baseline px-2 py-1">
            <span className="text-slate-500 w-24 shrink-0 text-xs uppercase tracking-wide">
              Sig:
            </span>
            <span className="text-slate-900 font-bold text-base">{sig}</span>
          </div>
        )}
      </div>

      {/* Footer strip */}
      <div className="bg-slate-100 rounded-b-xl px-4 py-2 text-center text-xs text-slate-400 font-sans">
        Rx# 00000 &nbsp;|&nbsp; Refills: 0 &nbsp;|&nbsp; Expires: 00/00/0000
      </div>
    </div>
  );
}
