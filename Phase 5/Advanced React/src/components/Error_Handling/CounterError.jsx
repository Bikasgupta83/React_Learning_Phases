
import { useState } from "react";

export function CounterError() {
  const [count, setCount] = useState(0);

  if (count > 3) {
    throw new Error("Too many counts!");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5">
      <h1 className="text-2xl font-bold">Count: {count}</h1>

      <button
        className="rounded border border-gray-200 bg-gray-200 p-2 hover:bg-gray-300"
        onClick={() => setCount(count + 1)}
      >
        Increase
      </button>
    </div>
  );
}
