"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const getProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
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

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>ID topilmadi</div>;

return (
  <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">
    
    <div className="max-w-5xl w-full bg-white rounded-2xl shadow-lg p-6 grid md:grid-cols-2 gap-8">

      {/* IMAGE */}
      <div className="flex justify-center items-center bg-gray-50 rounded-xl p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-80 object-contain"
        />
      </div>

      {/* INFO */}
      <div className="flex flex-col gap-4">

        {/* EXIT LINK */}
        <a
          href="/products"
          className="text-sm text-gray-500 hover:text-black transition w-fit"
        >
          ← Back to products
        </a>

        {/* TITLE */}
        <h1 className="text-2xl font-bold text-gray-900">
          {product.title}
        </h1>

        {/* CATEGORY */}
        <span className="text-xs bg-gray-900 text-white px-3 py-1 rounded-full w-fit">
          {product.category}
        </span>

        {/* PRICE */}
        <p className="text-3xl font-bold text-green-600">
          ${product.price}
        </p>

        {/* DESCRIPTION */}
        <p className="text-gray-600 text-sm leading-relaxed">
          {product.description}
        </p>

        {/* RATING */}
        <div className="flex items-center gap-3 text-sm">
          <span className="text-yellow-500">⭐</span>
          <span className="font-semibold">{product.rating.rate}</span>
          <span className="text-gray-400">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-3 mt-3">
          <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition w-full">
            Add to Cart
          </button>

          <button className="bg-gray-200 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-300 transition w-full">
            Buy Now
          </button>
        </div>

      </div>
    </div>
  </div>
);
}