import { useOrderBookStore } from '../../store/orderbook.store';

export class MarketFeedService {
  handleMessage(data: unknown) {
    const parsed = this.parse(data);

    parsed.forEach((update) => {
      useOrderBookStore.getState().updateLevel(update.price, update);
    });
  }

  private parse(data: unknown): Array<{ price: number; [key: string]: unknown }> {
    return data as Array<{ price: number; [key: string]: unknown }>;
  }
}
