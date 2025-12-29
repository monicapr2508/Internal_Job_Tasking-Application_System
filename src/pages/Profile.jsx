function Profile() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={{ marginBottom: "10px" }}>Employee Details</h2>

        <p><b>Employee ID:</b> EMP1023</p>

        <input style={styles.input} value="MONICA P R" readOnly />
        <input style={styles.input} value="Software Engineer" readOnly />
        <input style={styles.input} value="IT" readOnly />
        <input style={styles.input} value="2 Years" readOnly />
        <input style={styles.input} value="monica@company.com" readOnly />

        <h4 style={{ marginTop: "20px" }}>Skills</h4>
        <div style={styles.skills}>
          <span style={styles.skill}>React</span>
          <span style={styles.skill}>JavaScript</span>
          <span style={styles.skill}>HTML</span>
          <span style={styles.skill}>CSS</span>
          <span style={styles.skill}>Git</span>
        </div>

        <button style={styles.save}>Save Profile</button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 64px)", // navbar height
    display: "flex",
    justifyContent: "center",   // 👈 horizontal center
    alignItems: "flex-start",
    paddingTop: "50px",
    backgroundColor: "#f4f6f8",
    width: "100%"
  },
  card: {
    width: "420px",
    backgroundColor: "#ffffff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  skills: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginBottom: "20px"
  },
  skill: {
    backgroundColor: "#e7edff",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px"
  },
  save: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default Profile;
