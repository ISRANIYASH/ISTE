import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", sales: 1200 },
  { day: "Tue", sales: 2100 },
  { day: "Wed", sales: 800 },
  { day: "Thu", sales: 1600 },
  { day: "Fri", sales: 2400 },
  { day: "Sat", sales: 1800 },
  { day: "Sun", sales: 900 },
];

export default function SalesChart() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <div className="flex justify-between mb-4">
        <h3 className="font-semibold">Sales this Week</h3>
        <span className="text-green-600 font-semibold">$8,420 total</span>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#16a34a"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
