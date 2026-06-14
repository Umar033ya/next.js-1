"use client";

import Link from "next/link";
import useCardStore from "../store/card";

export default function ProductCard({ product }: any) {
  const addProducts = useCardStore((state) => state.addProducts);

  return (
    <div className="group bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

      {/* IMAGE */}
      <Link href={`/products/${product.id}`}>
        <div className="h-60 bg-gray-50 flex items-center justify-center overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="h-40 object-contain group-hover:scale-110 transition duration-300"
          />
        </div>
      </Link>

      {/* CONTENT */}
      <div className="p-5">

        <Link href={`/products/${product.id}`}>
          <h2 className="font-bold text-lg line-clamp-2 hover:text-blue-600 transition">
            {product.title}
          </h2>
        </Link>

        <p className="text-sm text-gray-500 mt-1">
          {product.category}
        </p>

        <p className="text-sm text-gray-600 mt-3 line-clamp-2">
          {product.description}
        </p>

        {/* PRICE + BUTTON */}
        <div className="flex items-center justify-between mt-5">

          <span className="text-xl font-black text-green-600">
            ${product.price}
          </span>

          <button
            onClick={() =>
              addProducts({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
              })
            }
            className="px-4 py-2 rounded-xl bg-black text-white hover:bg-gray-800 transition active:scale-95"
          >
            Add to Cart
          </button>

        </div>

      </div>
    </div>
  );
}