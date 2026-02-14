export default function AlertBox() {
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-xl flex justify-between items-center mb-8">
      <div>
        <p className="font-semibold">Attention!</p>
        <p>3 items are out of stock!</p>
      </div>

      <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
        Fix it now
      </button>
    </div>
  );
}
