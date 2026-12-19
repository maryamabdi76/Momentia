type OrnamentProps = {
  className?: string;
};

const GOLD = '#CEB47B';
const CREAM = '#F3DFAE';

const STARS: [number, number, number][] = [
  [8, 12, 0.18],
  [18, 28, 0.12],
  [27, 9, 0.2],
  [41, 18, 0.11],
  [53, 8, 0.16],
  [66, 22, 0.13],
  [78, 11, 0.18],
  [91, 26, 0.12],
  [12, 48, 0.11],
  [88, 52, 0.16],
  [6, 72, 0.13],
  [94, 68, 0.12],
  [22, 86, 0.17],
  [74, 90, 0.11],
];

/** Sparse night-sky specks behind the pavilion. */
export function HafezStarField({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={className} aria-hidden>
      {STARS.map(([x, y, r], index) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={index % 3 === 0 ? CREAM : GOLD} opacity={0.55} />
      ))}
    </svg>
  );
}

/** Small gold pomegranate, matching the Yalda marks beside the fal button. */
export function PomegranateMark({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 4.5c1.1 1.8 3.2 2.8 3.2 2.8S17.4 8 16 8s-3.2-.7-3.2-.7S14.9 6.3 16 4.5Z" fill={GOLD} />
      <path
        d="M16 8.4c5.4 0 9 4.2 9 9.4 0 5.6-3.8 9.4-9 9.4s-9-3.8-9-9.4c0-5.2 3.6-9.4 9-9.4Z"
        fill="none"
        stroke={GOLD}
        strokeWidth="1.4"
      />
      <circle cx="13.2" cy="16.2" r="1" fill={CREAM} />
      <circle cx="17.4" cy="15.4" r="1" fill={GOLD} />
      <circle cx="15.2" cy="19.6" r="1" fill={CREAM} />
      <circle cx="18.8" cy="18.8" r="0.9" fill={GOLD} />
    </svg>
  );
}

/** Diamond divider used between the two hemistichs of a couplet. */
export function CoupletMark({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden>
      <path d="M6 1.2 10.8 6 6 10.8 1.2 6 Z" fill="none" stroke={GOLD} strokeWidth="1.1" />
    </svg>
  );
}
