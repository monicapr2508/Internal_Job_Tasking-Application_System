import { useEffect, useState } from "react";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    // ✅ Seed jobs if empty (OLD BEHAVIOUR RESTORED)
    const storedJobs = JSON.parse(localStorage.getItem("jobs"));

    if (!storedJobs || storedJobs.length === 0) {
      const defaultJobs = [
        { id: 1, title: "Frontend Developer", department: "IT" },
        { id: 2, title: "Backend Developer", department: "IT" },
        { id: 3, title: "UI/UX Designer", department: "Design" }
      ];
      localStorage.setItem("jobs", JSON.stringify(defaultJobs));
      setJobs(defaultJobs);
    } else {
      setJobs(storedJobs);
    }

    setApplications(JSON.parse(localStorage.getItem("applications")) || []);
  }, []);

  const applyJob = (job) => {
    const newApplication = {
      id: Date.now(),
      jobId: job.id,
      title: job.title,
      status: "Pending"
    };

    const updatedApplications = [...applications, newApplication];
    localStorage.setItem("applications", JSON.stringify(updatedApplications));
    setApplications(updatedApplications);

    alert("✅ Applied successfully!");
  };

  const getCount = (jobId) =>
    applications.filter((a) => a.jobId === jobId).length;

  return (
    <div style={{ padding: "30px" }}>
      <h2>Jobs</h2>

      {jobs.map((job) => (
        <div key={job.id} style={card}>
          <h3>{job.title}</h3>
          <p>Department: {job.department}</p>
          <p><b>Applications:</b> {getCount(job.id)}</p>
          <button style={btn} onClick={() => applyJob(job)}>
            Apply
          </button>
        </div>
      ))}
    </div>
  );
}

const card = {
  background: "#fff",
  padding: "20px",
  marginBottom: "15px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

const btn = {
  padding: "8px 14px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Jobs;
