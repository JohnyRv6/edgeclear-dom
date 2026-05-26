# EdgeClear DOM

## Overview

This project implements a high-performance Trading Ladder (DOM) prototype using React, TypeScript, TailwindCSS, and Zustand.

The application simulates a high-frequency market data feed and focuses on minimizing unnecessary rerenders during realtime updates.

---

## Tech Stack

- React
- TypeScript
- TailwindCSS
- Zustand
- Vite

---

## Performance Strategy

The implementation uses granular Zustand selectors to ensure each ladder row subscribes only to its own price level state.

This avoids rerendering the entire ladder whenever a single price level updates.

Additional optimizations:

- React.memo for row and cell isolation
- Record-based state structure for O(1) access
- Stable rendering boundaries
- Lightweight transient flash animations

---

## State Management

Zustand was selected because it provides selector-based subscriptions with minimal overhead.

This is particularly important for realtime applications receiving updates every 100ms–250ms.

Using Context API would cause unnecessary rerenders across the component tree under high-frequency updates.

---

## Scaling Considerations

If multiple ladders needed to run simultaneously:

- State would be isolated per symbol
- WebSocket updates would be batched
- Virtualization could be introduced for larger depth sizes
- Shared workers could be considered for feed distribution

---

## Data Lag / Desync Handling

To detect stale market data:

- Track websocket timestamps
- Validate sequence IDs
- Detect missing update intervals
- Trigger automatic snapshot recovery
- Display a "Data Delayed" UI indicator

---

## Running Locally

```bash
pnpm install
pnpm run dev