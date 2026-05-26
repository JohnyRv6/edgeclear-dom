import { LadderHeader } from './ladder-header';

import { LadderRow } from './ladder-row';

import { useOrderBookStore } from '../../store/orderbook.store';

export function Ladder() {
  const prices = useOrderBookStore((state) => state.prices);

  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl">
      <LadderHeader />

      <div>
        {prices.map((price) => (
          <LadderRow key={price} price={price} />
        ))}
      </div>
    </div>
  );
}
