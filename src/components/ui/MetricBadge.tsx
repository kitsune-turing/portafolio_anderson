interface MetricBadgeProps {
  value: string;
  label: string;
}

export default function MetricBadge({ value, label }: MetricBadgeProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-playfair text-2xl text-ink-primary leading-none">
        {value}
      </span>
      <span className="font-outfit text-xs text-ink-secondary leading-tight max-w-[90px]">
        {label}
      </span>
    </div>
  );
}
