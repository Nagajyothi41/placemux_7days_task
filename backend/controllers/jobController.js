const Job = require("../models/Job");

// Get All Jobs
exports.getJobs = async (req, res) => {
  try {

    let jobs = await Job.find();

    // If database is empty, send sample jobs
    if (jobs.length === 0) {

      jobs = [

        {
          title: "Frontend Developer",
          company: "TCS",
          location: "Bangalore",
          salary: "5 LPA"
        },

        {
          title: "React Developer",
          company: "Infosys",
          location: "Hyderabad",
          salary: "6 LPA"
        },

        {
          title: "MERN Stack Developer",
          company: "Wipro",
          location: "Chennai",
          salary: "7 LPA"
        },

        {
          title: "Software Engineer",
          company: "Accenture",
          location: "Pune",
          salary: "8 LPA"
        }

      ];
    }

    res.status(200).json(jobs);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error fetching jobs"
    });

  }
};

// Add New Job
exports.addJob = async (req, res) => {

  try {

    const job = await Job.create(req.body);

    res.status(201).json({
      message: "Job Added Successfully",
      job
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error adding job"
    });

  }

};