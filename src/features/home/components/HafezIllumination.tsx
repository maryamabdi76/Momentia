type OrnamentProps = {
  className?: string;
  title?: string;
};

const GOLD = '#CEB47B';
const CREAM = '#F3DFAE';
const ROSE = '#EDB9AE';
const NAVY = '#0c132c';

function Stars({ points }: { points: [number, number, number?][] }) {
  return (
    <g>
      {points.map(([x, y, r = 1.3], index) => (
        <circle key={`${x}-${y}-${index}`} cx={x} cy={y} r={r} fill={index % 2 === 0 ? CREAM : GOLD} />
      ))}
    </g>
  );
}

/** Gold constellation corner, in the site's star-chart line. */
export function FloralCorner({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <path d="M12 108 L38 74 L70 58 L104 28" fill="none" stroke={GOLD} strokeWidth="1.2" />
      <path d="M38 74 L58 96" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.7" />
      <circle cx="12" cy="108" r="2.2" fill={CREAM} />
      <circle cx="38" cy="74" r="2.6" fill={GOLD} />
      <circle cx="70" cy="58" r="2.2" fill={CREAM} />
      <circle cx="104" cy="28" r="3" fill={GOLD} />
      <circle cx="58" cy="96" r="1.8" fill={ROSE} />
    </svg>
  );
}

/** Small gold pomegranate, drawn as a star-chart mark. */
export function PomegranateMark({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M32 12c2 4 6 6 6 6s-3 1-6 1-6-1-6-1 4-2 6-6Z" fill={GOLD} />
      <path
        d="M32 18c11 0 18 9 18 20 0 12-8 20-18 20S14 50 14 38c0-11 7-20 18-20Z"
        fill="none"
        stroke={GOLD}
        strokeWidth="2"
      />
      <circle cx="26" cy="34" r="1.8" fill={CREAM} />
      <circle cx="34" cy="32" r="1.8" fill={ROSE} />
      <circle cx="30" cy="42" r="1.8" fill={CREAM} />
      <circle cx="38" cy="40" r="1.8" fill={GOLD} />
    </svg>
  );
}

/** Hafezieh as a full gold line drawing. Nothing is cropped. */
export function HafezFigure({ className, title = 'آرامگاه حافظ، خط طلایی' }: OrnamentProps) {
  return (
    <svg viewBox="0 0 420 280" className={className ?? 'h-auto w-full'} role="img" aria-label={title}>
      <rect width="420" height="280" rx="24" fill={NAVY} />
      <Stars
        points={[
          [36, 34, 1.7],
          [92, 52],
          [150, 28, 2],
          [270, 30],
          [332, 48],
          [386, 26, 2.1],
          [28, 160],
          [48, 236],
          [392, 220],
          [350, 250],
        ]}
      />
      <path d="M36 34 L92 52 L150 28 M270 30 L332 48 L386 26" fill="none" stroke={GOLD} strokeOpacity="0.4" />
      <g fill="none" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M210 46 C186 62 176 86 176 104 L244 104 C244 86 234 62 210 46 Z" fill={GOLD} fillOpacity="0.12" />
        <path d="M186 104 H234 V122 H186 Z" />
        <path d="M168 122 H252" />
        <path d="M160 132 H260" />
        <path d="M168 132 V214 M196 132 V214 M224 132 V214 M252 132 V214" />
        <path d="M168 150 H252" strokeOpacity="0.7" />
        <path d="M154 214 H266" />
        <path d="M142 226 H278" />
        <path d="M130 238 H290" />
        <path d="M198 176 H222 V214 H198 Z" fill={GOLD} fillOpacity="0.1" />
        <path d="M176 78 C192 70 228 70 244 78" stroke={CREAM} strokeWidth="1.4" />
      </g>
      <circle cx="210" cy="46" r="2.4" fill={CREAM} />
      <circle cx="168" cy="132" r="2" fill={CREAM} />
      <circle cx="252" cy="132" r="2" fill={CREAM} />
      <circle cx="168" cy="214" r="2" fill={GOLD} />
      <circle cx="252" cy="214" r="2" fill={GOLD} />
    </svg>
  );
}

export function NightingaleFigure({ className, title = 'بلبل، خط طلایی' }: OrnamentProps) {
  return (
    <svg viewBox="0 0 240 320" className={className ?? 'h-auto w-full'} role="img" aria-label={title}>
      <rect width="240" height="320" rx="22" fill={NAVY} />
      <rect x="10" y="10" width="220" height="300" rx="16" fill="none" stroke={GOLD} strokeOpacity="0.35" />
      <Stars points={[[40, 42, 1.7], [196, 38, 2], [34, 270], [200, 278], [120, 28]]} />
      <g fill="none" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M46 214 C78 206 118 204 176 214" />
        <path d="M78 168 C96 142 138 140 156 162 C150 146 166 132 184 140 C176 126 194 120 204 132" />
        <path d="M184 140 L214 132" />
        <path d="M78 168 C70 186 78 206 102 210 C128 216 158 206 168 186 C176 172 168 160 156 162" fill={GOLD} fillOpacity="0.12" />
        <path d="M112 176 C128 166 146 172 150 186" />
        <path d="M118 210 L112 236 M142 208 L150 236" />
        <path d="M78 176 L58 168" />
      </g>
      <circle cx="176" cy="142" r="2.2" fill={CREAM} />
      <circle cx="118" cy="168" r="2.2" fill={ROSE} />
      <circle cx="72" cy="150" r="8" stroke={ROSE} strokeWidth="1.5" fill="none" />
      <circle cx="72" cy="150" r="2.4" fill={ROSE} />
    </svg>
  );
}

export function RoseFigure({ className, title = 'گل سرخ، خط طلایی' }: OrnamentProps) {
  return (
    <svg viewBox="0 0 240 320" className={className ?? 'h-auto w-full'} role="img" aria-label={title}>
      <rect width="240" height="320" rx="22" fill={NAVY} />
      <rect x="10" y="10" width="220" height="300" rx="16" fill="none" stroke={GOLD} strokeOpacity="0.35" />
      <Stars points={[[42, 40, 1.7], [198, 36, 2], [36, 276], [198, 284], [120, 26]]} />
      <g fill="none" stroke={GOLD} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M120 72 C96 72 82 92 90 110 C72 116 74 140 94 148 C90 168 108 182 120 172 C132 182 150 168 146 148 C166 140 168 116 150 110 C158 92 144 72 120 72 Z" fill={ROSE} fillOpacity="0.16" />
        <path d="M120 96 C108 104 108 120 120 128 C132 120 132 104 120 96 Z" />
        <path d="M120 172 V286" />
        <path d="M120 214 C96 204 78 214 74 234 C96 228 112 224 120 222" />
        <path d="M120 240 C146 228 166 238 172 258 C150 252 132 246 120 244" />
      </g>
      <circle cx="120" cy="112" r="2.3" fill={CREAM} />
      <circle cx="74" cy="234" r="2" fill={CREAM} />
      <circle cx="172" cy="258" r="2" fill={CREAM} />
    </svg>
  );
}

export function GardenFigure({ className, title = 'حافظیه در شب' }: OrnamentProps) {
  return (
    <svg viewBox="0 0 320 200" className={className ?? 'h-auto w-full'} role="img" aria-label={title}>
      <rect width="320" height="200" rx="22" fill={NAVY} />
      <rect x="10" y="10" width="300" height="180" rx="16" fill="none" stroke={GOLD} strokeOpacity="0.35" />
      <Stars points={[[36, 32, 1.7], [90, 24], [160, 30, 2], [230, 22], [286, 40], [40, 170], [280, 168]]} />
      <path d="M36 32 L90 24 L160 30 L230 22 L286 40" fill="none" stroke={GOLD} strokeOpacity="0.4" />
      <g fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M160 42 C142 54 136 70 136 82 H184 C184 70 178 54 160 42 Z" fill={GOLD} fillOpacity="0.12" />
        <path d="M142 82 H178 V94 H142 Z" />
        <path d="M128 100 H192 M136 100 V156 M160 100 V156 M184 100 V156" />
        <path d="M120 156 H200 M112 166 H208" />
        <path d="M62 150 C78 128 104 132 108 150" />
        <path d="M214 148 C230 126 258 132 262 150" />
      </g>
    </svg>
  );
}
