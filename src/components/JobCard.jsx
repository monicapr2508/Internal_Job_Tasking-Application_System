import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function JobCard({ job }) {
  const { applyJob } = useContext(AppContext);

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "14px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        width: "260px"
      }}
    >
      <h3>{job.title}</h3>
      <p><b>Department:</b> {job.dept}</p>
      <p><b>Experience:</b> {job.exp}</p>

      <button
        onClick={() => applyJob(job)}
        style={{
          marginTop: "10px",
          padding: "10px",
          width: "100%",
          borderRadius: "12px",
          border: "none",
          backgroundColor: "#2563eb",
          color: "white",
          cursor: "pointer"
        }}
      >
        Apply
      </button>
    </div>
  );
}

export default JobCard;
