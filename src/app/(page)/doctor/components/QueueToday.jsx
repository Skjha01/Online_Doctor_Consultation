const queueData = [
  {
    id: 1,
    name: "James Wilson",
    initials: "JW",
    type: "Routine Checkup",
    time: "10:00 AM",
    color: "bg-lime-400",
  },
  {
    id: 2,
    name: "Emily Davis",
    initials: "ED",
    type: "Follow-up",
    time: "11:30 AM",
    color: "bg-purple-200",
  },
];

export default function QueueToday() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">Queue Today</h2>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-100 text-indigo-600">
          {queueData.length} LEFT
        </span>
      </div>

      {/* Queue List */}
      <div className="space-y-6">
        {queueData.map((item) => (
          <div key={item.id} className="space-y-3">
            
            {/* Patient Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-black ${item.color}`}
                >
                  {item.initials}
                </div>

                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.type}</p>
                </div>
              </div>

              <span className="text-sm text-gray-500">{item.time}</span>
            </div>

            {/* Action Button */}
            <button
              className="w-full border border-indigo-300 text-indigo-600
              py-2 rounded-lg text-sm font-medium
              hover:bg-indigo-50 transition"
            >
              Start Consultation
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
