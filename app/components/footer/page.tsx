import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
        <div className="col-span-2">
          <h2 className="text-2xl font-black mb-4">BOOKMARKET</h2>
          <p className="text-gray-400 max-w-xs">Kelajak bilimdan boshlanadi. Biz esa shu bilimga erishishingiz uchun qulaylik yaratamiz.</p>
        </div>
        <div>
          <h4 className="font-bold mb-6">Menu</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link href="/products">Mahsulotlar</Link></li>
            <li><Link href="/about">Biz haqimizda</Link></li>
            <li><Link href="/settings">Sozlamalar</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Aloqa</h4>
          <p className="text-gray-400">tashkent@bookmarket.uz</p>
          <p className="text-gray-400">+998 90 000 00 00</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        © 2026 BookMarket. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}