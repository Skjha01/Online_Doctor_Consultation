import StatsGrid from "./StatsGrid";
import TrafficChart from "./TrafficChart";
import QueueToday from "./QueueToday";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      
      {/* Top stats */}
      <StatsGrid />

      {/* Bottom section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Chart */}
        <div className="xl:col-span-3">
          <TrafficChart />
        </div>

        {/* Queue */}
        <div className="xl:col-span-3">
          <QueueToday  />
        </div>

      </div> 
    </div>
  );
}
