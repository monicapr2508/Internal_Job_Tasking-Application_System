export default function Reports() {
  const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
  const apps = JSON.parse(localStorage.getItem("applications")) || [];

  return (
    <div style={{ padding: "30px" }}>
      <h2>Reports</h2>
      <p>Total Jobs: {jobs.length}</p>
      <p>Total Applications: {apps.length}</p>
    </div>
  );
}
