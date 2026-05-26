export function randomUpdate(current: number) {
  const delta = Math.floor(Math.random() * 20);

  const increase = Math.random() > 0.5;

  if (increase) {
    return current + delta;
  }

  return Math.max(0, current - delta);
}
