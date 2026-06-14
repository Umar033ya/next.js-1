
"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import useModeStore from "@/app/store/mode";

export default function ProductPage() {
  const { id } = useParams();
  const { darkMode } = useModeStore();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const getProduct = async () => {
      try {
        const res = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [id]);

  if (loading)
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          darkMode ? "bg-gray-950 text-white" : "bg-gray-100"
        }`}
      >
        Loading...
      </div>
    );

  if (!product)
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          darkMode ? "bg-gray-950 text-white" : "bg-gray-100"
        }`}
      >
        ID topilmadi
      </div>
    );

  return (
    <div
      className={`min-h-screen p-6 flex items-center justify-center transition-all duration-300 ${
        darkMode ? "bg-gray-950" : "bg-gray-100"
      }`}
    >
      <div
        className={`max-w-5xl w-full rounded-3xl shadow-2xl p-6 grid md:grid-cols-2 gap-8 transition-all duration-300 ${
          darkMode
            ? "bg-gray-900 text-white border border-gray-800"
            : "bg-white text-gray-900"
        }`}
      >
        {/* IMAGE */}
        <div
          className={`flex justify-center items-center rounded-2xl p-6 ${
            darkMode ? "bg-gray-800" : "bg-gray-50"
          }`}
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-80 object-contain hover:scale-105 transition duration-300"
          />
        </div>

        {/* INFO */}
        <div className="flex flex-col gap-4">

          {/* BACK */}
          <a
            href="/products"
            className={`text-sm transition w-fit ${
              darkMode
                ? "text-gray-400 hover:text-white"
                : "text-gray-500 hover:text-black"
            }`}
          >
            ← Back to products
          </a>

          {/* TITLE */}
          <h1 className="text-2xl font-bold leading-snug">
            {product.title}
          </h1>

          {/* CATEGORY */}
          <span className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full w-fit">
            {product.category}
          </span>

          {/* PRICE */}
          <p className="text-3xl font-black text-green-500">
            ${product.price}
          </p>

          {/* DESCRIPTION */}
          <p
            className={`text-sm leading-relaxed ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {product.description}
          </p>

          {/* RATING */}
          <div className="flex items-center gap-3 text-sm">
            <span className="text-yellow-500">⭐</span>
            <span className="font-semibold">{product.rating.rate}</span>
            <span
              className={
                darkMode ? "text-gray-400" : "text-gray-500"
              }
            >
              ({product.rating.count} reviews)
            </span>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-3 mt-3">

            <button className="bg-black text-white dark:bg-white dark:text-black px-5 py-2 rounded-xl hover:scale-105 transition w-full">
              Add to Cart
            </button>

            <button
              className={`px-5 py-2 rounded-xl transition w-full ${
                darkMode
                  ? "bg-gray-700 text-white hover:bg-gray-600"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              Buy Now
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

