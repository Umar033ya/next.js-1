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
      className={`sticky top-0 z-50 border-b transition ${
        darkMode
          ? "bg-gray-900 border-gray-700"
          : "bg-white border-gray-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">

        <Link
          href="/"
          className={`text-2xl font-extrabold ${
            darkMode ? "text-white" : "text-blue-600"
          }`}
        >
          Market<span className={darkMode ? "text-gray-300" : "text-gray-900"}>
            Place
          </span>
        </Link>

        <nav className="hidden md:flex gap-6">

          <Link className={darkMode ? "text-gray-300" : "text-gray-600"} href="/">Home</Link>
          <Link className={darkMode ? "text-gray-300" : "text-gray-600"} href="/products">Products</Link>
          <Link className={darkMode ? "text-gray-300" : "text-gray-600"} href="/about">About</Link>
          <Link className={darkMode ? "text-gray-300" : "text-gray-600"} href="/count">Count</Link>

          <button
            onClick={setDarkMode}
            className="px-4 py-2 rounded-full bg-black text-white"
          >
            Dark
          </button>

          <button
            onClick={setLightMode}
            className="px-4 py-2 rounded-full border"
          >
            Light
          </button>

        </nav>

      </div>
    </header>
  );
}