"use client";

import useCounterStore from "../store/counter";

export default function CountPage() {
  const { count, increment, decrement } = useCounterStore();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-center text-2xl font-bold mb-6">
          Counter
        </h1>

        <div className="flex items-center gap-4">

          <button
            onClick={decrement}
            className="w-14 h-14 bg-red hover:bg-red-600  text-3xl font-bold rounded-xl transition"
          >
            -
          </button>

          <div className="w-32 h-14 flex items-center justify-center bg-gray-100 rounded-xl text-3xl font-bold">
            {count}
          </div>

          <button
            onClick={increment}
            className="w-14 h-14 hover:bg-green-600  text-3xl font-bold rounded-xl transition"
          >
            +
          </button>

        </div>

      </div>
    </div>
  );
}