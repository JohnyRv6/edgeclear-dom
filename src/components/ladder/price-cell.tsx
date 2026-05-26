import { memo } from 'react';

interface Props {
  value: number;
}

export const PriceCell = memo(({ value }: Props) => {
  return (
    <div className="border-x border-zinc-800 p-2 text-center font-mono text-sm text-zinc-100">
      {value.toFixed(2)}
    </div>
  );
});
