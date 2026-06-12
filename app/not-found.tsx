import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh]">
      <h1 className="text-9xl font-black text-gray-200">404</h1>
      <h2 className="text-2xl font-bold mt-4">Sahifa topilmadi</h2>
      <Link href="/" className="mt-6 text-blue-600 hover:underline font-semibold">
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}