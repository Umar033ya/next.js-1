"use client";

import Link from "next/link";
import useModeStore from "../../store/mode";

export default function Footer() {
const { darkMode } = useModeStore();

return (
<footer
className={`transition-all duration-300 ${
        darkMode
          ? "bg-gray-950 text-white border-t border-gray-800"
          : "bg-white text-gray-900 border-t border-gray-200"
      }`}
> <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">


    <div className="col-span-2">
      <h2
        className={`text-3xl font-black mb-4 ${
          darkMode ? "text-white" : "text-blue-600"
        }`}
      >
        BOOKMARKET
      </h2>

      <p
        className={`max-w-xs leading-relaxed ${
          darkMode ? "text-gray-400" : "text-gray-600"
        }`}
      >
        Kelajak bilimdan boshlanadi. Biz esa shu bilimga erishishingiz
        uchun qulaylik yaratamiz.
      </p>
    </div>

    <div>
      <h4 className="font-bold mb-6 text-lg">Menu</h4>

      <ul
        className={`space-y-4 ${
          darkMode ? "text-gray-400" : "text-gray-600"
        }`}
      >
        <li>
          <Link
            href="/products"
            className="hover:text-blue-500 transition-all duration-300"
          >
            Mahsulotlar
          </Link>
        </li>

        <li>
          <Link
            href="/about"
            className="hover:text-blue-500 transition-all duration-300"
          >
            Biz haqimizda
          </Link>
        </li>

        <li>
          <Link
            href="/settings"
            className="hover:text-blue-500 transition-all duration-300"
          >
            Sozlamalar
          </Link>
        </li>
      </ul>
    </div>

    <div>
      <h4 className="font-bold mb-6 text-lg">Aloqa</h4>

      <div
        className={`space-y-3 ${
          darkMode ? "text-gray-400" : "text-gray-600"
        }`}
      >
        <p>tashkent@bookmarket.uz</p>
        <p>+998 90 000 00 00</p>
      </div>
    </div>

  </div>

  <div
    className={`max-w-7xl mx-auto px-6 mt-2 pt-8 pb-6 border-t text-center text-sm ${
      darkMode
        ? "border-gray-800 text-gray-500"
        : "border-gray-200 text-gray-500"
    }`}
  >
    © 2026 BookMarket. Barcha huquqlar himoyalangan.
  </div>
</footer>


);
}
