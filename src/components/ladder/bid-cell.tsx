import { memo } from 'react';

import { cn } from '../../utils/cn';

interface Props {
  value: number;
  flash: 'up' | 'down' | null;
  onClick: () => void;
}

export const BidCell = memo(({ value, flash, onClick }: Props) => {
  return (
    <button
      aria-label="Buy Limit Order"
      onClick={onClick}
      className={cn(
        'w-full p-2 text-left font-mono text-sm transition-colors hover:bg-green-500/10',
        flash === 'up' && 'flash-up',
        flash === 'down' && 'flash-down',
      )}
    >
      <span className="text-green-400">{value}</span>
    </button>
  );
});
