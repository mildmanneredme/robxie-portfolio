/** The studio's m with its hat. Each app wears its own hat colour. */
export function StudioMark({ hat = "#f2be67", size = 24 }: { hat?: string; size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 96 96" className="shrink-0">
      <rect width="96" height="96" rx="24" fill="var(--tile)" />
      <path
        d="M25 73V55.5A11.5 11.5 0 0 1 48 55.5V73M48 55.5A11.5 11.5 0 0 1 71 55.5V73"
        fill="none"
        stroke="#faf8f4"
        strokeWidth="10.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        transform="rotate(14 58.5 35)"
        d="M43.5 31.5A15 15 0 0 1 73.5 31.5H79.5A3.25 3.25 0 0 1 79.5 38H37.5A3.25 3.25 0 0 1 37.5 31.5Z"
        fill={hat}
      />
    </svg>
  );
}
