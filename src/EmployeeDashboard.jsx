export default function EmployeeDashboard() {
  const apps = JSON.parse(localStorage.getItem("applications")) || [];
  const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

  return (
    <div style={styles.page}>
      {/* Welcome Banner */}
      <div style={styles.banner}>
        <h2>Welcome, Employee 👋</h2>
        <p>Explore internal opportunities and grow your career</p>
      </div>

      {/* Stats Cards */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>{jobs.length}</h3>
          <p>Available Jobs</p>
        </div>

        <div style={styles.card}>
          <h3>{apps.length}</h3>
          <p>Jobs Applied</p>
        </div>

        <div style={styles.card}>
          <h3>Pending</h3>
          <p>Application Status</p>
        </div>
      </div>

      {/* Extra Sections */}
      <div style={styles.bottomGrid}>
        {/* Recommended Roles */}
        <div style={styles.largeCard}>
          <h4>⭐ Recommended Roles</h4>
          <ul>
            <li>Frontend Developer – IT</li>
            <li>Backend Developer – IT</li>
            <li>UI/UX Designer – Design</li>
          </ul>
        </div>

        {/* Recent Openings */}
        <div style={styles.largeCard}>
          <h4>🆕 Recent Openings</h4>
          <ul>
            <li>React Developer</li>
            <li>Node.js Engineer</li>
            <li>QA Analyst</li>
          </ul>
        </div>
      </div>

      {/* Announcements */}
      <div style={styles.announcement}>
        <h4>📢 HR Announcements</h4>
        <ul>
          <li>Internal hiring drive is active</li>
          <li>Interview schedules will be shared via email</li>
          <li>Keep your profile updated for better visibility</li>
        </ul>
      </div>

      {/* Career Tips */}
      <div style={styles.tips}>
        <h4>💡 Career Tips</h4>
        <ul>
          <li>Apply for roles aligned with your skillset</li>
          <li>Learn new technologies to improve chances</li>
          <li>Internal mobility helps faster growth</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    background: "#f5f7fb",
    minHeight: "100vh"
  },
  banner: {
    background: "#1e40af",
    color: "white",
    padding: "25px",
    borderRadius: "12px",
    marginBottom: "30px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "30px"
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)"
  },
  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
    marginBottom: "30px"
  },
  largeCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)"
  },
  announcement: {
    background: "#eef2ff",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "30px"
  },
  tips: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)"
  }
};
