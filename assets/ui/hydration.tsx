"use client";

import { useState } from "react";

/**
 * HydrationModal Component
 * ----------------------------------------
 * Displays information about React Hydration and Custom Hooks
 * with modals for each topic.
 */
export default function HydrationModal() {
  const [isHydrationOpen, setIsHydrationOpen] = useState(false);
  const [isHookOpen, setIsHookOpen] = useState(false);

  return (
    <div className="mt-6 space-y-2">
      {/* Link to open Hydration modal */}
      <p
        className="text-sm text-white/50 cursor-pointer hover:text-green-400 transition"
        onClick={() => setIsHydrationOpen(true)}
      >
        Hydration in React
      </p>

      {/* Link to open Custom Hook modal */}
      <p
        className="text-sm text-white/50 cursor-pointer hover:text-blue-400 transition"
        onClick={() => setIsHookOpen(true)}
      >
        React Custom Hooks
      </p>

      {/* Hydration Modal */}
      {isHydrationOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-white text-black p-6 rounded-2xl shadow-xl max-w-lg w-full">
            <h2 className="text-xl font-bold mb-3 text-green-700">🧩 React Hydration</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Hydration is the process where React takes over a page that was already{" "}
              <strong>rendered on the server</strong> (SSR) and makes it interactive in
              the browser.
            </p>

            <ul className="text-sm list-disc ml-5 mt-3 text-gray-700 space-y-1">
              <li>🖥️ Server: Next.js renders your page into static HTML.</li>
              <li>
                📦 Browser: React loads the same component tree and attaches event
                listeners (like <code>onClick</code>, <code>useState</code>).
              </li>
              <li>💡 This process connects server-rendered HTML with client interactivity.</li>
            </ul>

            <p className="mt-3 text-sm text-gray-700">
              <strong>Without hydration</strong>, your SSR page would look complete but
              buttons and inputs would not work.
            </p>

            <button
              onClick={() => setIsHydrationOpen(false)}
              className="mt-5 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Custom Hook Modal */}
      {isHookOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-white text-black p-6 rounded-2xl shadow-xl max-w-2xl w-full overflow-y-auto max-h-[90vh]">
            <h2 className="text-xl font-bold mb-3 text-blue-700">
              ⚙️ React Custom Hooks
            </h2>

            <p className="text-sm leading-relaxed text-gray-700">
              Custom Hooks are reusable JavaScript functions that start with
              <strong> "use"</strong> and allow you to share logic between components
              without repeating code.
            </p>

            <h3 className="text-md mt-3 font-semibold text-gray-800">
              🧠 Rules of Custom Hooks:
            </h3>
            <ul className="text-sm list-disc ml-5 mt-2 text-gray-700 space-y-1">
              <li>They must start with the word <code>use</code>.</li>
              <li>They can call other Hooks (like <code>useState</code>, <code>useEffect</code>).</li>
              <li>They must be called at the top level of a component or another hook.</li>
              <li>They should not be called inside loops, conditions, or nested functions.</li>
            </ul>

            <h3 className="text-md mt-4 font-semibold text-gray-800">💻 Example:</h3>

            <pre className="bg-gray-900 text-green-400 text-sm p-4 rounded-lg overflow-x-auto font-mono mt-2">
              <code>
{`// useCounter.js
import { useState } from 'react';

export function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

// Usage:
import { useCounter } from './useCounter';

function CounterComponent() {
  const { count, increment, decrement, reset } = useCounter(5);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`}
              </code>
            </pre>

            <p className="text-sm text-gray-700 mt-3">
              🧩 Custom Hooks make your components cleaner, more readable, and more
              maintainable by separating logic from UI.
            </p>

            <button
              onClick={() => setIsHookOpen(false)}
              className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
