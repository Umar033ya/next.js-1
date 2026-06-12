'use client';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
      <h2 className="text-3xl font-bold text-red-600">Xatolik yuz berdi!</h2>
      <p className="text-gray-600 mt-2">{error.message}</p>
      <button 
        onClick={() => reset()}
        className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Qayta urinib ko'rish
      </button>
    </div>
  );
}