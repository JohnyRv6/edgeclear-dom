export function LadderHeader() {
  return (
    <div className="grid grid-cols-3 border-b border-zinc-800 bg-zinc-900 text-xs font-semibold uppercase tracking-wide text-zinc-400">
      <div className="p-2 text-left">Bid</div>

      <div className="p-2 text-center">Price</div>

      <div className="p-2 text-right">Ask</div>
    </div>
  );
}
