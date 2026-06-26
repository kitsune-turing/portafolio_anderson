interface SealMarkProps {
  size?: number;
}

export default function SealMark({ size = 48 }: SealMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="24"
        r="22"
        stroke="var(--color-ink-secondary)"
        strokeWidth="1"
      />
      <circle
        cx="24"
        cy="24"
        r="17"
        stroke="var(--color-ink-secondary)"
        strokeWidth="0.5"
        strokeDasharray="2 4"
      />
      <text
        x="24"
        y="30"
        textAnchor="middle"
        fontFamily="var(--font-noto-sc)"
        fontSize="15"
        fill="var(--color-ink-secondary)"
      >
        安
      </text>
    </svg>
  );
}
