export function LogoMark({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 26c0-9 6-16 14-16 6 0 8 4 6 8-1 2-4 2-5-1-1-2-3-2-4 0-2 4 2 7 7 6"
        stroke="#E3A72E"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="26" cy="12" r="2.4" fill="#D8432B" />
    </svg>
  );
}

export function BucketIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M30 40 L38 100 Q60 108 82 100 L90 40 Z"
        fill="#DACBA8"
        stroke="#0A1413"
        strokeWidth="3"
      />
      <path
        d="M30 40 Q60 52 90 40 L86 30 Q60 42 34 30 Z"
        fill="#E6D9BE"
        stroke="#0A1413"
        strokeWidth="3"
      />
      <path
        d="M40 30 Q60 6 80 30"
        stroke="#0A1413"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

const catchIcons = {
  prawn: (
    <path
      d="M10 30c4-10 16-16 24-10 6 4 4 12-3 15-9 5-19 2-21-5z"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
  ),
  crab: (
    <>
      <ellipse cx="24" cy="26" rx="13" ry="9" stroke="currentColor" strokeWidth="2.6" />
      <path
        d="M14 22l-6-6M34 22l6-6M18 34l-3 7M30 34l3 7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </>
  ),
  mussel: <ellipse cx="24" cy="24" rx="10" ry="15" stroke="currentColor" strokeWidth="2.6" />,
  lobster: (
    <path
      d="M14 32c4-14 20-20 26-10 4 6-2 12-10 12-4 8-16 6-16-2z"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
  ),
  octopus: (
    <>
      <circle cx="24" cy="20" r="8" stroke="currentColor" strokeWidth="2.6" />
      <path
        d="M17 26c-3 4-5 9-4 14M22 27c-1 5-1 10 1 14M27 27c2 5 3 10 2 14M32 26c3 4 5 9 4 14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </>
  ),
  mixed: (
    <>
      <path d="M8 24a16 16 0 0 1 32 0" stroke="currentColor" strokeWidth="2.6" />
      <path
        d="M12 24h24M8 24h32"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </>
  ),
};

export function CatchIcon({ name, className = "w-11 h-11" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {catchIcons[name]}
    </svg>
  );
}
