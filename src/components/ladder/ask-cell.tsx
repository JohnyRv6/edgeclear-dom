import { memo } from 'react';

import { cn } from '../../utils/cn';

interface Props {
  value: number;
  flash: 'up' | 'down' | null;
  onClick: () => void;
}

export const AskCell = memo(({ value, flash, onClick }: Props) => {
  return (
    <button
      aria-label="Sell Limit Order"
      onClick={onClick}
      className={cn(
        'w-full p-2 text-right font-mono text-sm transition-colors hover:bg-red-500/10',
        flash === 'up' && 'flash-up',
        flash === 'down' && 'flash-down',
      )}
    >
      <span className="text-red-400">{value}</span>
    </button>
  );
});
