export default function ActionButtons({ onAddSale, onAddStock, onRegister }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {/* Add Sale */}
      <button
        onClick={onAddSale}
        className="flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl shadow hover:bg-green-600 transition"
      >
        🛒 Add Sale
      </button>

      {/* Add Stock */}
      <button
        onClick={onAddStock}
        className="flex items-center justify-center gap-2 border border-green-500 text-green-600 px-6 py-3 rounded-xl hover:bg-green-50 transition"
      >
        📦 Add Stock
      </button>

      {/* Register Customer */}
      <button
        onClick={onRegister}
        className="flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
      >
        👤 Register Customer
      </button>
    </div>
  );
}
