"use client";

import useModeStore from "../store/mode";

export default function AboutPage() {
  const { darkMode } = useModeStore();

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        darkMode
          ? "bg-gray-950 text-white"
          : "bg-white text-gray-900"
      }`}
    >
      <div className="max-w-5xl mx-auto py-20 px-4">

        <h1 className="text-5xl font-black mb-12">
          BookMarket haqida
        </h1>

        <div className="grid md:grid-cols-2 gap-16">

          <div className="space-y-6">

            <p
              className={`text-lg leading-relaxed ${
                darkMode
                  ? "text-gray-300"
                  : "text-gray-600"
              }`}
            >
              2026-yilda asos solingan BookMarket – bu o'zbek tilidagi eng katta texnik kitoblar ombori.
            </p>

            <p
              className={`text-lg leading-relaxed ${
                darkMode
                  ? "text-gray-300"
                  : "text-gray-600"
              }`}
            >
              Jamoamiz dunyoning eng sara nashriyotlari bilan hamkorlik qiladi.
            </p>

          </div>

          <div className="space-y-8">

            <div
              className={`border-l-4 pl-6 py-3 rounded-r-xl ${
                darkMode
                  ? "border-blue-500 bg-gray-900"
                  : "border-blue-600 bg-gray-50"
              }`}
            >
              <h3 className="font-bold text-2xl">10,000+</h3>
              <p className={darkMode ? "text-gray-400" : "text-gray-500"}>
                Mamnun foydalanuvchilar
              </p>
            </div>

            <div
              className={`border-l-4 pl-6 py-3 rounded-r-xl ${
                darkMode
                  ? "border-blue-500 bg-gray-900"
                  : "border-blue-600 bg-gray-50"
              }`}
            >
              <h3 className="font-bold text-2xl">500+</h3>
              <p className={darkMode ? "text-gray-400" : "text-gray-500"}>
                Eng sara texnik kitoblar
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}