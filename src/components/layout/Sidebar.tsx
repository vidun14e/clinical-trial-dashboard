
import { LayoutDashboard, Users, Settings, Activity } from "lucide-react";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <Activity size={24} />
        </div>

        <div>
          <h2>Clinical Trial Dashboard</h2>
          <p>Research Management</p>
        </div>
      </div>

      <nav className="sidebar-navigation">
        <p className="sidebar-heading">WORKSPACE</p>

        <div className="navigation-item active">
          <LayoutDashboard size={19} />
          <span>Overview</span>
        </div>

        <div className="navigation-item">
          <Users size={19} />
          <span>Participants</span>
        </div>
      </nav>

      <div className="sidebar-bottom">
        <div className="navigation-item">
          <Settings size={19} />
          <span>Settings</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
