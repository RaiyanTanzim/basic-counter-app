import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
  }

  function handleDecrement() {
    setCount(count - 1);
  }

  function handleReset() {
    setCount(0);
  }
  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <div className="bg-white rounded-xl shadow-md text-center p-6">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          My Counter App
        </h1>
        <p className="text-xl mb-6 text-gray-600">Count: {count}</p>

        <div className="space-x-4">
          {/* increment button */}
          <button
            onClick={handleIncrement}
            className="cursor-pointer px-4 py-2 bg-green-400 rounded-lg text-white font-semibold hover:bg-green-600 transition"
          >
            Increase
          </button>

          {/* decrement button */}
          <button
            onClick={handleDecrement}
            className="cursor-pointer px-4 py-2 bg-red-500 rounded-lg text-white font-semibold hover:bg-red-700 transition"
          >
            Decrease
          </button>

          {/* reset button */}
          <button
            onClick={handleReset}
            className="cursor-pointer px-4 py-2 bg-black rounded-lg text-white font-semibold hover:bg-gray-600 transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
