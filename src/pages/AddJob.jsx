import { useState } from "react";

export default function AddJob() {
  const [title, setTitle] = useState("");
  const [dept, setDept] = useState("");

  const addJob = () => {
    if (!title || !dept) {
      alert("Please fill all fields");
      return;
    }

    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    jobs.push({
      id: Date.now(),
      title,
      dept
    });

    localStorage.setItem("jobs", JSON.stringify(jobs));
    setTitle("");
    setDept("");
    alert("Job added successfully");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>Add New Job</h2>
        <p style={{ color: "#555" }}>
          Create internal job openings for employees
        </p>

        <input
          style={styles.input}
          placeholder="Job Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Department"
          value={dept}
          onChange={e => setDept(e.target.value)}
        />

        <button style={styles.button} onClick={addJob}>
          Add Job
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f7fb",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "50px"
  },
  card: {
    background: "#fff",
    padding: "30px",
    width: "380px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  button: {
    marginTop: "20px",
    width: "100%",
    padding: "10px",
    background: "#1e40af",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600"
  }
};
