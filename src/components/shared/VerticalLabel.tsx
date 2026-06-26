import { cn } from '@/lib/utils';

interface VerticalLabelProps {
  text: string;
  className?: string;
}

export default function VerticalLabel({ text, className }: VerticalLabelProps) {
  return (
    <span
      className={cn(
        'font-noto-sc text-xs tracking-[0.35em] text-ink-secondary/35 select-none shrink-0',
        className
      )}
      style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}
