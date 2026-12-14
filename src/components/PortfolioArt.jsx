import React from 'react';

export const brandMark = (
  <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
    {Array.from({length: 6}, (_, i) => <path key={i} d="M20 1V39" stroke="currentColor" strokeWidth="5" transform={`rotate(${i * 30} 20 20)`} />)}
  </svg>
);

export const orbit = (
  <svg className="orbit" viewBox="0 0 540 490" aria-hidden="true">
    <circle cx="347" cy="176" r="150" className="sun-disc" />
    <g fill="none" stroke="currentColor" strokeWidth="1.65" transform="rotate(-32 270 245)">
      {Array.from({length: 86}, (_, i) => {
        const t = i / 85;
        const x = 105 + 323 * t;
        const y = 245 + 40 * Math.sin(t * Math.PI * 2);
        return <ellipse key={i} cx={x} cy={y} rx={83 + 16 * Math.sin(t * Math.PI)}
          ry={155 - 65 * Math.sin(t * Math.PI)} transform={`rotate(${-32 + 85 * t} ${x} ${y})`} />;
      })}
    </g>
    <path d="M6 13h14m-7-7v14M520 13h14m-7-7v14M6 477h14m-7-7v14M520 477h14m-7-7v14" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);
