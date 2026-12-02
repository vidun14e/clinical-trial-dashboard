
import StatCard from "../components/dashboard/StatCard";
import EnrollmentChart from "../components/dashboard/EnrollmentChart";
import ParticipantStatusChart from "../components/dashboard/ParticipantStatusChart";
import ParticipantTable from "../components/participants/ParticipantTable";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dashboard-stats">
        <StatCard
          title="Total Participants"
          value="1,248"
          description="12.5% increase this month"
        />

        <StatCard
          title="Active Trials"
          value="18"
          description="Currently running"
        />

        <StatCard
          title="Enrollment Rate"
          value="76%"
          description="4.2% increase this month"
        />

        <StatCard
          title="Completed Trials"
          value="7"
          description="Successfully completed"
        />
      </div>
      <div className="dashboard-charts">
        <EnrollmentChart />
        <ParticipantStatusChart />
      </div>
      <ParticipantTable />
    </div>
  );
}

export default Dashboard;
