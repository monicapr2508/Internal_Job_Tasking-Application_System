import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={styles.nav}>
      <div>
        <Link style={styles.link} to={role === "hr" ? "/hr-dashboard" : "/employee-dashboard"}>Dashboard</Link>
        <Link style={styles.link} to="/jobs">Jobs</Link>
        <Link style={styles.link} to="/applications">Applications</Link>
        {role === "hr" && <Link style={styles.link} to="/add-job">Add Job</Link>}
        {role === "hr" && <Link style={styles.link} to="/reports">Reports</Link>}
        {role === "employee" && <Link style={styles.link} to="/profile">Profile</Link>}
      </div>

      <button style={styles.logout} onClick={logout}>Logout</button>
    </div>
  );
}

const styles = {
  nav: {
    background: "#1e2a78",
    padding: "12px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  link: {
    color: "white",
    marginRight: "15px",
    textDecoration: "none",
    fontWeight: "500"
  },
  logout: {
    background: "#dc2626",
    color: "white",
    border: "none",
    padding: "6px 14px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};
