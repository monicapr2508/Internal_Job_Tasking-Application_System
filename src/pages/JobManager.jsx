import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import "./JobManager.css";

function JobManager() {
  const { applyForJob } = useContext(AppContext);

  const jobs = [
    {
      title: "Frontend Developer",
      department: "IT",
      experience: "2+ Years",
    },
    {
      title: "Data Analyst",
      department: "Analytics",
      experience: "1+ Year",
    },
  ];

  return (
    <div className="page-container">
      <h1>Jobs</h1>

      {jobs.map((job, index) => (
        <div className="job-card" key={index}>
          <h3>{job.title}</h3>
          <p>{job.department}</p>
          <p>{job.experience}</p>

          <button
            className="apply-btn"
            onClick={() => applyForJob(job)}
          >
            Apply
          </button>
        </div>
      ))}
    </div>
  );
}

export default JobManager;
