export default function AttentionBanner() {
  return (
    <div className="flex justify-between items-center bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl mb-6">
      <div className="flex items-center gap-3">
        <span className="text-xl">⚠️</span>
        <div>
          <p className="font-semibold">Attention!</p>
          <p className="text-sm">3 items are out of stock!</p>
        </div>
      </div>

      <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
        Fix it now
      </button>
    </div>
  );
}
