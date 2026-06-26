import type { ComponentType } from 'react';
import type { IconProps } from '@phosphor-icons/react';

interface SpecializationCellProps {
  Icon: ComponentType<IconProps>;
  title: string;
  description: string;
}

export default function SpecializationCell({
  Icon,
  title,
  description,
}: SpecializationCellProps) {
  return (
    <div className="flex flex-col gap-2 p-4 border-t border-ink-border">
      <Icon size={18} className="text-ink-secondary" weight="light" />
      <h4 className="font-outfit text-sm font-medium text-ink-primary">{title}</h4>
      <p className="font-outfit text-xs text-ink-secondary leading-relaxed">{description}</p>
    </div>
  );
}
