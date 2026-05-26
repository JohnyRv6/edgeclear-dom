import { Ladder } from './components/ladder/ladder';

import { useMockFeed } from './hooks/use-mock-feed';

import './styles/animations.css';

function App() {
  useMockFeed();

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 p-8">
      <div>
        <h1 className="mb-4 text-center text-2xl font-bold text-zinc-100">
          EdgeClear Trading Ladder
        </h1>

        <Ladder />
      </div>
    </main>
  );
}

export default App;
