import { useEffect, useState } from "react";
import axios from "axios";
import "./Jobs.css";

function Jobs() {

  const [jobs, setJobs] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/jobs")
      .then((res) => {

        setJobs(res.data);

      })
      .catch((err) => {

        console.log(err);

      });

  }, []);

  return (

    <div className="jobs-container">

      <h1>💼 Job Recommendations</h1>

      <p className="subtitle">
        Recommended Jobs For You
      </p>

      <div className="jobs-grid">

        {jobs.length === 0 ? (

          <h3>Loading Jobs...</h3>

        ) : (

          jobs.map((job, index) => (

            <div
              key={index}
              className="job-card"
            >

              <h2>{job.title}</h2>

              <p>
                <strong>Company:</strong>
                {" "}
                {job.company}
              </p>

              <p>
                <strong>Location:</strong>
                {" "}
                {job.location}
              </p>

              <p>
                <strong>Salary:</strong>
                {" "}
                {job.salary}
              </p>

              <button>
                Apply Now
              </button>

            </div>

          ))

        )}

      </div>

    </div>

  );

}

export default Jobs;