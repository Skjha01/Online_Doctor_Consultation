// components/dashboard/TrafficChart.jsx
export default function TrafficChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm mt-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Weekly Patient Traffic</h2>
        <select className="border rounded-md px-3 py-1 text-sm">
          <option>This Week</option>
          <option>Last Week</option>
        </select>
      </div>

      {/* Chart placeholder */}
      <div className="h-64 bg-gradient-to-r from-indigo-100 to-indigo-200 rounded-xl flex items-center justify-center text-gray-500">
        Chart goes here
      </div>
    </div>
  );
}
