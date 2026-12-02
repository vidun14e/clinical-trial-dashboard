
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import "./ParticipantStatusChart.css";

const participantStatusData = [
  { name: "Enrolled", value: 520 },
  { name: "Screening", value: 180 },
  { name: "Completed", value: 350 },
  { name: "Withdrawn", value: 198 },
];

const COLORS = ["#7c3aed", "#3b82f6", "#10b981", "#f59e0b"];

function ParticipantStatusChart() {
  return (
    <div className="participant-status-chart">
      <div className="chart-heading">
        <h2>Participant Status</h2>
        <p>Distribution of participants by status</p>
      </div>

      <div className="status-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={participantStatusData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={3}
            >
              {participantStatusData.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ParticipantStatusChart;
