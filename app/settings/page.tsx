export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto py-16 px-4">
      <h1 className="text-4xl font-black mb-10">Profil va Tizim Sozlamalari</h1>
      
      <div className="space-y-12">
        <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Foydalanuvchi ma'lumotlari</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <input type="text" placeholder="Ism" className="p-4 border rounded-2xl w-full" />
            <input type="text" placeholder="Familiya" className="p-4 border rounded-2xl w-full" />
            <input type="email" placeholder="Email manzili" className="p-4 border rounded-2xl w-full md:col-span-2" />
          </div>
          <button className="mt-6 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700">Profilni yangilash</button>
        </section>

        <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Interfeys</h2>
          <div className="flex justify-between items-center p-6 border rounded-2xl">
            <div>
              <h3 className="font-bold text-lg">Tungi rejim</h3>
              <p className="text-gray-500">Ko'zlarni charchashdan asrang</p>
            </div>
            <div className="w-16 h-8 bg-gray-200 rounded-full cursor-pointer relative transition-all">
              <div className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow"></div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}