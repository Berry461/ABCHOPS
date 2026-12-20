// Simple drawings shown for snacks that don't have a photo yet.
const B = "#c9781f", D = "#8a4a12";

const art: Record<string, React.ReactNode> = {
  mosa: (
    <>
      <circle cx="70" cy="60" r="24" fill={D} />
      <circle cx="110" cy="50" r="24" fill={B} />
      <circle cx="135" cy="72" r="22" fill={D} />
      <circle cx="95" cy="80" r="20" fill={B} />
    </>
  ),
  fishpie: (
    <>
      <path d="M30 80a70 56 0 0 1 140 0Z" fill="#f0bb62" stroke={D} strokeWidth="3" />
      <path d="M34 80h132" stroke={D} strokeWidth="6" strokeDasharray="6 6" />
      <path d="M80 58q20-14 40 0q-20 14-40 0Zm40 0 10-8v16Z" fill={D} />
    </>
  ),
  fishroll: (
    <>
      <rect x="36" y="36" width="128" height="40" rx="20" fill="#d98a2b" stroke={D} strokeWidth="3" />
      <path d="M84 56q16-10 32 0q-16 10-32 0Zm32 0 8-6v12Z" fill={D} />
    </>
  ),
  eggroll: (
    <>
      <circle cx="100" cy="58" r="40" fill={B} stroke={D} strokeWidth="3" />
      <ellipse cx="100" cy="58" rx="24" ry="20" fill="#fffaf0" />
      <circle cx="100" cy="58" r="11" fill="#ffc21a" />
    </>
  ),
};

export function SnackArt({ id, label }: { id: string; label: string }) {
  return (
    <svg viewBox="0 0 200 110" role="img" aria-label={label}>
      {art[id] ?? <circle cx="100" cy="58" r="36" fill={B} />}
    </svg>
  );
}
