import { memo, useEffect, useRef, useState } from 'react';

import { useOrderBookStore } from '../../store/orderbook.store';

import { BidCell } from './bid-cell';
import { AskCell } from './ask-cell';
import { PriceCell } from './price-cell';

interface Props {
  price: number;
}

export const LadderRow = memo(({ price }: Props) => {
  const level = useOrderBookStore((state) => state.levels[price]);

  const previousBid = useRef(level.bidSize);
  const previousAsk = useRef(level.askSize);

  const [bidFlash, setBidFlash] = useState<'up' | 'down' | null>(null);

  const [askFlash, setAskFlash] = useState<'up' | 'down' | null>(null);

  useEffect(() => {
    if (level.bidSize > previousBid.current) {
      setBidFlash('up');
    }

    if (level.bidSize < previousBid.current) {
      setBidFlash('down');
    }

    previousBid.current = level.bidSize;

    const timeout = setTimeout(() => {
      setBidFlash(null);
    }, 150);

    return () => clearTimeout(timeout);
  }, [level.bidSize]);

  useEffect(() => {
    if (level.askSize > previousAsk.current) {
      setAskFlash('up');
    }

    if (level.askSize < previousAsk.current) {
      setAskFlash('down');
    }

    previousAsk.current = level.askSize;

    const timeout = setTimeout(() => {
      setAskFlash(null);
    }, 150);

    return () => clearTimeout(timeout);
  }, [level.askSize]);

  const handleBuy = () => {
    console.log({
      side: 'BUY LIMIT',
      price,
    });
  };

  const handleSell = () => {
    console.log({
      side: 'SELL LIMIT',
      price,
    });
  };

  return (
    <div className="grid grid-cols-3 border-b border-zinc-900">
      <BidCell value={level.bidSize} flash={bidFlash} onClick={handleBuy} />

      <PriceCell value={price} />

      <AskCell value={level.askSize} flash={askFlash} onClick={handleSell} />
    </div>
  );
});
