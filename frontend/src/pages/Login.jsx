import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authService";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] =
    useState(false);

  const submit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const res = await loginUser({
        email,
        password
      });

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    }

    setLoading(false);

  };

  return (

    <div className="login-container">

      <div className="login-card">

        <div className="login-header">

          <h1>🚀 PlaceMux</h1>

          <p>
            Student Assessment &
            Placement Platform
          </p>

        </div>

        <h2>Login</h2>

        <form onSubmit={submit}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button
            type="submit"
            className="login-btn"
          >
            {
              loading
                ? "Logging In..."
                : "Login"
            }
          </button>

        </form>

        <div className="extra-links">

          <Link to="/verify-otp">
            <button className="otp-btn">
              🔐 Verify OTP
            </button>
          </Link>

          <p className="register-text">
            Don't have an account?
          </p>

          <Link to="/register">
            <button className="register-btn">
              Create Account
            </button>
          </Link>

        </div>

      </div>

    </div>

  );
}

export default Login;