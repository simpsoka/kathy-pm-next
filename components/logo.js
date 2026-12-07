// Dot-matrix "K." logo, a nod to flip-disc and segment displays.
// A 6×7 grid of discs on an emerald tile; "on" discs spell K, and an
// orange disc acts as the period. Hovering flips the K discs to orange.
//
// The grid uses a 7-unit step in a 64×64 viewBox with generous green padding
// (about 8 units top/bottom, 11.5 left/right). Every row and every column shares the
// same sub-pixel offset, so the discs line up evenly at any size.
const K = [
  'X...X.',
  'X..X..',
  'X.X...',
  'XX....',
  'X.X...',
  'X..X..',
  'X...XS',
];

const SIZE = 64;
const STEP = 7;
const R = 2.9;
const X0 = (SIZE - 5 * STEP) / 2; // 14.5
const Y0 = (SIZE - 6 * STEP) / 2; // 11

export function LogoDiscs() {
  return K.flatMap((row, y) =>
    row.split('').map((c, x) => (
      <circle
        key={`${x}-${y}`}
        cx={X0 + x * STEP}
        cy={Y0 + y * STEP}
        r={R}
        className={c === 'X' ? 'disc-on' : c === 'S' ? 'disc-spark' : 'disc-off'}
      />
    ))
  );
}

export default function Logo({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className={`logo ${className}`} role="img" aria-label="Kathy Korevec">
      <rect width={SIZE} height={SIZE} rx="15" fill="#0B5D41" />
      <LogoDiscs />
    </svg>
  );
}
