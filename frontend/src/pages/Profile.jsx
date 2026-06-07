import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    college: "",
    degree: "",
    skills: "",
    experience: "",
    resumeUrl: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/profile",
        {
          ...form,
          skills: form.skills.split(",")
        }
      );

      alert("Profile Saved Successfully");

    } catch (err) {

      console.log(err);
      alert("Error Saving Profile");

    }
  };

  return (
    <div className="profile-container">

      <div className="profile-card">

        {/* Navigation Buttons */}
        <div className="nav-buttons">

          <button
            className="back-btn"
            onClick={() => navigate(-1)}
          >
            ⬅ Back
          </button>

          <button
            className="dashboard-btn"
            onClick={() => navigate("/dashboard")}
          >
            🏠 Dashboard
          </button>

        </div>

        <div className="profile-header">
          <h1>👤 Student Profile</h1>

          <p>
            Complete your profile to get
            better assessment results and
            job recommendations.
          </p>
        </div>

        <form onSubmit={submit}>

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
            type="text"
            name="college"
            placeholder="College Name"
            value={form.college}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="degree"
            placeholder="Degree"
            value={form.degree}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="skills"
            placeholder="Skills (React, Node, MongoDB)"
            value={form.skills}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="experience"
            placeholder="Experience"
            value={form.experience}
            onChange={handleChange}
          />

          <input
            type="url"
            name="resumeUrl"
            placeholder="Resume URL"
            value={form.resumeUrl}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="save-btn"
          >
            Save Profile
          </button>

        </form>

      </div>

    </div>
  );
}

export default Profile;