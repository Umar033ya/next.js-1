export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto py-20 px-4">
      <h1 className="text-5xl font-black mb-12">BookMarket haqida</h1>
      <div className="grid md:grid-cols-2 gap-16">
        <div className="space-y-6">
          <p className="text-lg text-gray-600 leading-relaxed">
            2026-yilda asos solingan BookMarket – bu o'zbek tilidagi eng katta texnik kitoblar ombori. Bizning maqsadimiz – har bir dasturchini sifatli resurslar bilan ta'minlash.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Jamoamiz dunyoning eng sara nashriyotlari bilan hamkorlik qiladi. Biz shunchaki kitob sotmaymiz, biz bilim almashinuvi uchun platforma yaratamiz.
          </p>
        </div>
        <div className="space-y-8">
          <div className="border-l-4 border-blue-600 pl-6">
            <h3 className="font-bold text-xl">10,000+</h3>
            <p className="text-gray-500">Mamnun foydalanuvchilar</p>
          </div>
          <div className="border-l-4 border-blue-600 pl-6">
            <h3 className="font-bold text-xl">500+</h3>
            <p className="text-gray-500">Eng sara texnik kitoblar</p>
          </div>
        </div>
      </div>
    </div>
  );
}