import { useEffect } from 'react';

import { UPDATE_INTERVAL_MS } from '../constants/trading.constants';

import { useOrderBookStore } from '../store/orderbook.store';

import { randomUpdate } from '../utils/random-update';

export function useMockFeed() {
  const prices = useOrderBookStore((state) => state.prices);

  const updateLevel = useOrderBookStore(
    (state) => state.updateLevel,
  );

  useEffect(() => {
    const interval = setInterval(() => {
      for (let i = 0; i < 15; i++) {
        const randomPrice =
          prices[
            Math.floor(Math.random() * prices.length)
          ];

        const currentLevel =
          useOrderBookStore.getState().levels[
            randomPrice
          ];

        updateLevel(randomPrice, {
          bidSize: randomUpdate(
            currentLevel.bidSize,
          ),

          askSize: randomUpdate(
            currentLevel.askSize,
          ),
        });
      }
    }, UPDATE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [prices, updateLevel]);
}