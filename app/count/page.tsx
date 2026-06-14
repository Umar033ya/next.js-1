"use client";

import useCounterStore from "../store/counter";
import useModeStore from "../store/mode";

export default function CountPage() {
const { count, increment, decrement } = useCounterStore();
const { darkMode } = useModeStore();

return (
<div
className={`min-h-screen flex items-center justify-center transition-all duration-300 ${
        darkMode ? "bg-gray-950" : "bg-gray-100"
      }`}
>
<div
className={`p-10 rounded-3xl shadow-2xl transition-all duration-300 ${
          darkMode
            ? "bg-gray-900 text-white shadow-black/40"
            : "bg-white text-gray-900"
        }`}
> <h1 className="text-center text-3xl font-black mb-8">
Counter </h1>

    <div className="flex items-center gap-5">

      <button
        onClick={decrement}
        className="w-14 h-14 bg-red-500 hover:bg-red-600 text-white text-3xl font-bold rounded-xl transition-all duration-300 hover:scale-105"
      >
        -
      </button>

      <div
        className={`w-32 h-14 flex items-center justify-center rounded-xl text-3xl font-bold transition-all duration-300 ${
          darkMode ? "bg-gray-800 text-white" : "bg-gray-100 text-black"
        }`}
      >
        {count}
      </div>

      <button
        onClick={increment}
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white text-3xl font-bold rounded-xl transition-all duration-300 hover:scale-105"
      >
        +
      </button>

    </div>
  </div>
</div>


);
}
