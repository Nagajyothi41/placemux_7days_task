import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">

      <div className="home-card">

        <div className="logo-section">
          <h1>🚀 PlaceMux</h1>
          <p>
            Student Assessment & Placement Platform
          </p>
        </div>

        <div className="feature-section">

          <div className="feature-box">
            👤 Student Profile
          </div>

          <div className="feature-box">
            📝 Online Assessment
          </div>

          <div className="feature-box">
            📊 Result Analysis
          </div>

          <div className="feature-box">
            💼 Job Recommendations
          </div>

        </div>

        <div className="home-buttons">

          <Link to="/login">
            <button className="login-btn">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="register-btn">
              Register
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Home;