// components/dashboard/StatCard.jsx
export default function StatCard({ icon, label, value, bg }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm flex items-center gap-4">
      <div className={`p-3 rounded-xl ${bg}`}>{icon}</div>

      <div>
        <p className="text-gray-500 text-sm">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}
