import { create } from 'zustand';

import type { PriceLevel } from '../types/orderbook.types';

import { generatePriceLevels } from '../utils/generate-price-levels';

interface OrderBookStore {
  levels: Record<number, PriceLevel>;

  updateLevel: (price: number, changes: Partial<PriceLevel>) => void;

  prices: number[];
}

export const useOrderBookStore = create<OrderBookStore>((set) => {
  const levels = generatePriceLevels();

  return {
    levels,

    prices: Object.keys(levels)
      .map(Number)
      .sort((a, b) => b - a),

    updateLevel: (price, changes) => {
      set((state) => ({
        levels: {
          ...state.levels,

          [price]: {
            ...state.levels[price],
            ...changes,
          },
        },
      }));
    },
  };
});
