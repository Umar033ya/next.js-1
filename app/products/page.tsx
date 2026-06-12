import Link from 'next/link';
export default async function ProductsPage() {
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products");

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: Product[] = await res.json();

  return data;
}

  const products = await getProducts();

return (
  <div className="max-w-7xl mx-auto px-4 py-16">
    <h2 className="text-4xl font-black mb-10 text-gray-900">
      Mahsulotlar katalogi
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <div
  key={product.id}
  className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-2xl transition-all duration-300"
>
  <Link href={`/products/${product.id}`}>
    <img
      src={product.image}
      alt={product.title}
      className="w-full h-56 object-contain mb-6"
    />

    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
      {product.title}
    </h3>

    <p className="text-blue-600 text-sm font-semibold mb-3">
      {product.category}
    </p>
  </Link>

  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
    {product.description}
  </p>

  <div className="flex items-center gap-2 mb-4">
    ⭐ {product.rating.rate}
    <span className="text-gray-500">
      ({product.rating.count} reviews)
    </span>
  </div>

  <div className="flex justify-between items-center border-t pt-4">
    <span className="text-2xl font-black text-green-600">
      ${product.price}
    </span>

    <button className="bg-gray-900 text-white px-5 py-2 rounded-xl font-bold hover:bg-black transition">
      Sotib olish
    </button>
  </div>
</div>
      ))}
    </div>
  </div>
);
}