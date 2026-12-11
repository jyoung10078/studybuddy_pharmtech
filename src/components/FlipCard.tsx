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
      className="min-h-[200px] w-full cursor-pointer"
      style={{ perspective: '1000px' }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          minHeight: '200px',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.5s',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front face */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          {front}
        </div>

        {/* Back face */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50 p-6 shadow-sm"
        >
          {back}
        </div>
      </div>
    </div>
  );
}
