import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/authService";
import "./Register.css";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await registerUser(form);

      alert(
        "Registered Successfully. OTP = 123456"
      );

      navigate("/verify-otp");

    } catch (error) {

      alert("Registration Failed");

    }
  };

  return (
    <div className="register-container">

      <div className="register-card">

        <div className="register-header">

          <h1>🚀 PlaceMux</h1>

          <p>
            Student Assessment &
            Placement Platform
          </p>

        </div>

        <h2>Create Account</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="student">
              Student
            </option>

            <option value="admin">
              Admin
            </option>
          </select>

          <button
            type="submit"
            className="register-btn"
          >
            Register
          </button>

        </form>

        <p className="login-text">
          Already have an account?
        </p>

        <Link to="/login">
          <button className="login-btn">
            Login Here
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Register;