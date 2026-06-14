"use client";

import useCardStore from "../store/card";
import useModeStore from "../store/mode";

export default function Buy() {
  const { products, removeProducts, clearProducts } = useCardStore();
  const { darkMode } = useModeStore();

  return (
    <div
      className={`min-h-screen p-10 transition-all duration-300 ${
        darkMode ? "bg-gray-950 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <h1 className="text-4xl font-black mb-8">
        🛒 Your Cart
      </h1>

      {products.length === 0 ? (
        <div
          className={`p-6 rounded-2xl text-center shadow ${
            darkMode ? "bg-gray-900 text-gray-400" : "bg-white text-gray-500"
          }`}
        >
          Cart bo‘sh 😅
        </div>
      ) : (
        <>
          <div className="grid gap-4">

            {products.map((product) => (
              <div
                key={product.id}
                className={`flex items-center justify-between p-4 rounded-2xl shadow transition hover:scale-[1.01] ${
                  darkMode
                    ? "bg-gray-900 border border-gray-800"
                    : "bg-white border border-gray-200"
                }`}
              >
                <div className="flex items-center gap-4">

                  <div
                    className={`p-2 rounded-xl ${
                      darkMode ? "bg-gray-800" : "bg-gray-100"
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-16 h-16 object-contain"
                    />
                  </div>

                  <div>
                    <h2 className="font-bold line-clamp-1">
                      {product.title}
                    </h2>
                    <p className="text-green-500 font-semibold">
                      ${product.price}
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => removeProducts(product.id)}
                  className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition"
                >
                  Remove
                </button>
              </div>
            ))}

          </div>

          {/* CLEAR BUTTON */}
          <div className="mt-8 flex justify-end">
            <button
              onClick={clearProducts}
              className="px-6 py-3 rounded-xl font-bold bg-red-600 text-white hover:bg-red-700 transition"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

