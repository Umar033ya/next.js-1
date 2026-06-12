"use client";

import Link from "next/link";
import useModeStore from "./store/mode";

export default function Home() {
  const { darkMode } = useModeStore();

  return (
    <main
      className={`flex flex-col items-center justify-center min-h-[70vh] text-center px-4 ${
        darkMode ? "bg-gray-950 text-white" : "bg-white text-black"
      }`}
    >
      <h1 className="text-6xl font-black mb-6">
        Kitoblar olamiga xush kelibsiz
      </h1>

      <p className={`text-xl mb-8 max-w-lg ${
        darkMode ? "text-gray-300" : "text-gray-600"
      }`}>
        Sifatli va qulay kitoblar xaridi endi yanada osonlashdi.
      </p>

      <Link className="px-8 py-3 bg-blue-600 text-white rounded-full font-bold" href="/products">
        Kitoblarni ko'rish
      </Link>
    </main>
  );
}