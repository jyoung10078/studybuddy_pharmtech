'use client';

import React from 'react';

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  flipped: boolean;
  onFlip: () => void;
}

export default function FlipCard({ front, back, flipped, onFlip }: FlipCardProps) {
  return (
    <div
      onClick={onFlip}
      className="w-full cursor-pointer"
      style={{ perspective: '1000px' }}
    >
      <div
        style={{
          display: 'grid',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.5s',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front face */}
        <div
          aria-hidden={flipped}
          style={{
            gridArea: '1 / 1',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className="min-w-0 wrap-anywhere rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          {front}
        </div>

        {/* Back face */}
        <div
          aria-hidden={!flipped}
          style={{
            gridArea: '1 / 1',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="min-w-0 wrap-anywhere rounded-xl border border-blue-200 bg-blue-50 p-6 shadow-sm"
        >
          {back}
        </div>
      </div>
    </div>
  );
}
