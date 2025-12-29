import { useEffect, useState } from "react";

function Applications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    setApplications(
      JSON.parse(localStorage.getItem("applications")) || []
    );
  }, []);

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>My Applications</h2>
      <p style={styles.subText}>
        Track the status of your internal job applications
      </p>

      {applications.length === 0 ? (
        <div style={styles.emptyCard}>
          <h3>No applications yet 🚀</h3>
          <p>Apply for internal jobs to grow your career</p>
        </div>
      ) : (
        <div style={styles.list}>
          {applications.map((app) => (
            <div key={app.id} style={styles.card}>
              <div>
                <h3 style={{ marginBottom: "5px" }}>{app.title}</h3>
                <p style={{ color: "#555" }}>
                  Application ID: {app.id}
                </p>
              </div>

              <div style={styles.right}>
                <span style={styles.status}>{app.status}</span>
                <button style={styles.viewBtn}>View Details</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Extra info section to fill space */}
      <div style={styles.infoBox}>
        <h4>📌 Application Process</h4>
        <ul>
          <li>Status updates after HR review</li>
          <li>Shortlisted candidates will be contacted</li>
          <li>Keep your profile updated</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    background: "#f8fafc",
    minHeight: "100vh"
  },
  heading: {
    marginBottom: "5px"
  },
  subText: {
    color: "#555",
    marginBottom: "20px"
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  right: {
    textAlign: "right"
  },
  status: {
    display: "inline-block",
    background: "#facc15",
    color: "#000",
    padding: "6px 14px",
    borderRadius: "20px",
    fontWeight: "600",
    marginBottom: "10px"
  },
  viewBtn: {
    display: "block",
    padding: "6px 14px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  emptyCard: {
    background: "#fff",
    padding: "40px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)"
  },
  infoBox: {
    marginTop: "30px",
    background: "#eef2ff",
    padding: "20px",
    borderRadius: "10px"
  }
};

export default Applications;
