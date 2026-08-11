// components/dashboard/StatsGrid.jsx
import { Calendar, Users, Clock, Check } from "lucide-react";
import StatCard from "./StatCard";

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <StatCard
        icon={<Calendar />}
        label="Total Appointments"
        value="3"
        bg="bg-indigo-100 text-indigo-600"
      />
      <StatCard
        icon={<Users />}
        label="Total Patients"
        value="3"
        bg="bg-green-100 text-green-600"
      />
      <StatCard
        icon={<Clock />}
        label="Pending Requests"
        value="2"
        bg="bg-yellow-100 text-yellow-600"
      />
      <StatCard
        icon={<Check />}
        label="Completed"
        value="1"
        bg="bg-pink-100 text-pink-600"
      />
    </div>
  );
}
