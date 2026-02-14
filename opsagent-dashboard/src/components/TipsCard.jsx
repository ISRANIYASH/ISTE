export default function TipsCard() {
  return (
    <div className="bg-green-50 border border-green-200 p-6 rounded-2xl">
      <h3 className="font-semibold mb-4 text-green-700">Tips for You</h3>

      <ul className="space-y-3 text-sm text-gray-700">
        <li>
          You're selling a lot of{" "}
          <span className="font-bold text-green-600">milk</span> today.
        </li>
        <li>Friday afternoons are your busiest time.</li>
        <li>
          <span className="font-bold">Bread</span> is almost finished!
        </li>
      </ul>

      <button className="mt-4 w-full bg-white border border-green-400 text-green-600 py-2 rounded-lg hover:bg-green-100 transition">
        View more tips
      </button>
    </div>
  );
}
