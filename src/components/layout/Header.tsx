
import { Search, Bell } from "lucide-react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-title">
        <h1>Overview</h1>
        <p>Welcome back! Here's what's happening with your trials.</p>
      </div>

      <div className="header-actions">
        <button className="header-icon">
          <Search size={20} />
        </button>

        <button className="header-icon">
          <Bell size={20} />
        </button>

        <div className="header-profile">
          <div className="profile-avatar">VE</div>
          <div>
            <h3>Vidun</h3>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
