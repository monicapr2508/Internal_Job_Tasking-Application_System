export default function HRDashboard() {
  const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
  const apps = JSON.parse(localStorage.getItem("applications")) || [];

  return (
    <div style={styles.page}>
      {/* Company Banner */}
      <div style={styles.banner}>
        <h2> TalentHub Corporation</h2>
        <p>“Empowering Internal Career Growth”</p>
      </div>

      {/* Top Stats */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>{jobs.length}</h3>
          <p>Total Jobs</p>
        </div>

        <div style={styles.card}>
          <h3>{apps.length}</h3>
          <p>Total Applications</p>
        </div>

        <div style={styles.card}>
          <h3>Active</h3>
          <p>Hiring Status</p>
        </div>
      </div>

      {/* Middle Section */}
      <div style={styles.middleGrid}>
        {/* Hiring Pipeline */}
        <div style={styles.largeCard}>
          <h4>📊 Hiring Pipeline</h4>
          <ul>
            <li>Applied – {apps.length}</li>
            <li>Shortlisted – 0</li>
            <li>Interview Scheduled – 0</li>
            <li>Selected – 0</li>
          </ul>
        </div>

        {/* Department Openings */}
        <div style={styles.largeCard}>
          <h4>🏢 Department-wise Openings</h4>
          <ul>
            <li>IT – {jobs.length}</li>
            <li>HR – 0</li>
            <li>Finance – 0</li>
            <li>Design – 0</li>
          </ul>
        </div>
      </div>

      {/* Recent Applications */}
      <div style={styles.section}>
        <h4>📥 Recent Applications</h4>
        {apps.length === 0 ? (
          <p>No applications received yet</p>
        ) : (
          apps.slice(0, 3).map((app, i) => (
            <p key={i}>• Job ID {app.jobId} – Pending</p>
          ))
        )}
      </div>

      {/* HR Announcements */}
      <div style={styles.section}>
        <h4>📢 HR Announcements</h4>
        <ul>
          <li>New internal openings available</li>
          <li>Interview scheduling in progress</li>
          <li>Focus on internal talent growth</li>
          <li>Update job postings regularly</li>
        </ul>
      </div>

      {/* Quick Actions */}
      <div style={styles.quickActions}>
        <h4>⚡ Quick HR Actions</h4>
        <div style={styles.actionGrid}>
          <div style={styles.actionCard}>➕ Add New Job</div>
          <div style={styles.actionCard}>📄 View Applications</div>
          <div style={styles.actionCard}>📊 Generate Reports</div>
          <div style={styles.actionCard}>🗓 Schedule Interviews</div>
        </div>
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
  middleGrid: {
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
  section: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "30px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)"
  },
  quickActions: {
    background: "#eef2ff",
    padding: "20px",
    borderRadius: "10px"
  },
  actionGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px",
    marginTop: "15px"
  },
  actionCard: {
    background: "#fff",
    padding: "15px",
    borderRadius: "8px",
    textAlign: "center",
    fontWeight: "600",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  }
};
