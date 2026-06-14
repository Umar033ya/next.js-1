"use client";

import Link from "next/link";
import { useEffect } from "react";
import useModeStore from "../../store/mode";

export default function Header() {
const { darkMode, setDarkMode, setLightMode, hydrate } = useModeStore();

useEffect(() => {
hydrate();
}, []);

return (
<header
className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
        darkMode
          ? "bg-gray-950/90 border-gray-800 shadow-lg shadow-black/20"
          : "bg-white/90 border-gray-200 shadow-md"
      }`}
> <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">

    <Link
      href="/"
      className={`text-3xl font-black tracking-wide transition-all duration-300 hover:scale-105 ${
        darkMode ? "text-white" : "text-blue-600"
      }`}
    >
      Market
      <span
        className={`${
          darkMode ? "text-blue-400" : "text-gray-900"
        }`}
      >
        Place
      </span>
    </Link>

    <nav className="hidden md:flex items-center gap-6">

      <Link
        href="/"
        className={`font-medium transition-all duration-300 hover:text-blue-500 ${
          darkMode ? "text-gray-300" : "text-gray-600"
        }`}
      >
        Home
      </Link>

      <Link
        href="/products"
        className={`font-medium transition-all duration-300 hover:text-blue-500 ${
          darkMode ? "text-gray-300" : "text-gray-600"
        }`}
      >
        Products
      </Link>

      <Link
        href="/about"
        className={`font-medium transition-all duration-300 hover:text-blue-500 ${
          darkMode ? "text-gray-300" : "text-gray-600"
        }`}
      >
        About
      </Link>

      <Link
        href="/count"
        className={`font-medium transition-all duration-300 hover:text-blue-500 ${
          darkMode ? "text-gray-300" : "text-gray-600"
        }`}
      >
        Count
      </Link>
      <Link
        href="/buy"
        className={`font-medium transition-all duration-300 hover:text-blue-500 ${
          darkMode ? "text-gray-300" : "text-gray-600"
        }`}
      >
        Store
      </Link>
      <div className="flex gap-2 ml-2">

        <button
          onClick={setDarkMode}
          className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
            darkMode
              ? "bg-gray-700 text-white shadow-lg"
              : "bg-gray-100 text-gray-800 hover:bg-gray-200"
          }`}
        >
          🌙 Dark
        </button>

        <button
          onClick={setLightMode}
          className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
            !darkMode
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-gray-800 text-gray-200 hover:bg-gray-700"
          }`}
        >
          ☀️ Light
        </button>

      </div>

    </nav>

  </div>
</header>


);
}
