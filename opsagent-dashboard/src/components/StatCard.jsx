import { useEffect, useState } from "react";

export default function StatCard({ title, value, subtitle, color }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const numericValue =
      typeof value === "number"
        ? value
        : Number(String(value).replace(/[^0-9]/g, "")) || 0;

    let start = 0;
    const duration = 800;
    const increment = numericValue / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setCount(numericValue);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [value]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
      <h3 className="text-gray-500 mb-2">{title}</h3>
      <p className={`text-3xl font-bold ${color}`}>
        {count.toLocaleString()}
      </p>
      {subtitle && (
        <p className="text-sm text-gray-500 mt-2">{subtitle}</p>
      )}
    </div>
  );
}
