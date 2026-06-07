import { Link, useNavigate } from "react-router-dom";

import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };
  return (
    <div className="dashboard-container">

      <div className="dashboard-card">

        <div className="dashboard-header">
          <h1>🚀 PlaceMux Dashboard</h1>
          <p>
            Student Assessment & Placement Platform
          </p>
        </div>

        <div className="dashboard-menu">

          <Link className="dashboard-link" to="/profile">
            <button className="dashboard-btn">
              👤 Profile Builder
            </button>
          </Link>

          <Link className="dashboard-link" to="/assessment">
            <button className="dashboard-btn">
              📝 Assessment Section
            </button>
          </Link>

          <Link className="dashboard-link" to="/result">
            <button className="dashboard-btn">
              📈 Results Section
            </button>
          </Link>

          <Link className="dashboard-link" to="/jobs">
            <button className="dashboard-btn">
              💼 Job Recommendations
            </button>
          </Link>
          <Link className="dashboard-link" to="/interview">
            <button className="dashboard-btn">
              🎤 Mock Interview
            </button>
          </Link>
          <Link to="/admin" className="dashboard-link">
            <button className="dashboard-btn">👨‍💼 Admin Dashboard</button>
          </Link>
          <button onClick={logout} className="logout-btn">🚪 Logout</button>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;