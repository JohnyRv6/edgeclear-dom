import {
  BASE_PRICE,
  TICK_SIZE,
  TOTAL_LEVELS,
} from '../constants/trading.constants';
import type { PriceLevel } from '../types/orderbook.types';

export function generatePriceLevels(): Record<number, PriceLevel> {
  const levels: Record<number, PriceLevel> = {};

  for (let i = 0; i < TOTAL_LEVELS; i++) {
    const price = BASE_PRICE + i * TICK_SIZE;

    levels[price] = {
      price,
      bidSize: Math.floor(Math.random() * 200),
      askSize: Math.floor(Math.random() * 200),
    };
  }

  return levels;
}
