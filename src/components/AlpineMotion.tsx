import type { CSSProperties } from 'react';

// Offsets within the flock, with independent wing beats.
const flock = [
  [0, 0, 1], [34, 14, .8], [61, 29, .68], [46, -11, .74], [88, -20, .58],
];

export default function AlpineMotion() {
  return (
    <div className="alpine-motion" aria-hidden="true">
      <div className="flock">
        {flock.map(([x, y, scale], i) => (
          <svg key={i} viewBox="0 0 32 14" width={32 * scale} height={14 * scale}
            style={{ left: x, top: y, animationDelay: `-${i * 1.7}s` }}>
            <g style={{ animationDelay: `-${i * .37}s` }}>
              <path d="M0 2Q10 1 16 9Q22 0 32 1Q22 3 16 13Q8 4 0 2Z" />
            </g>
          </svg>
        ))}
      </div>
      {Array.from({ length: 48 }, (_, i) => (
        <i key={i} style={{
          left: (i * 37 % 101) + '%',
          top: (54 + i * 17 % 49) + '%',
          '--size': (1.5 + i % 4 * .7) + 'px',
          '--drift': (i % 2 ? 1 : -1) * (20 + i % 7 * 8) + 'px',
          animationDelay: `-${i * 2.39}s`,
          animationDuration: `${8 + i % 9}s`,
        } as CSSProperties} />
      ))}
    </div>
  );
}
