
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./EnrollmentChart.css";

const enrollmentData = [
  { month: "Jan", participants: 120 },
  { month: "Feb", participants: 180 },
  { month: "Mar", participants: 250 },
  { month: "Apr", participants: 310 },
  { month: "May", participants: 420 },
  { month: "Jun", participants: 500 },
];

function EnrollmentChart() {
  return (
    <div className="enrollment-chart">
      <div className="chart-heading">
        <h2>Enrollment Overview</h2>
        <p>Participant enrollment over the last 6 months</p>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={enrollmentData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="participants"
              stroke="#7c3aed"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default EnrollmentChart;
