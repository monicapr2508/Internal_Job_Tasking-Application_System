import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Jobs from "./pages/Jobs";
import Applications from "./pages/Applications";
import AddJob from "./pages/AddJob";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";
import EmployeeDashboard from "./EmployeeDashboard";
import HRDashboard from "./HRDashboard";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const role = localStorage.getItem("role");

  return (
    <>
      {role && <Navbar />}

      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/employee-dashboard" element={
          <ProtectedRoute allowedRole="employee">
            <EmployeeDashboard />
          </ProtectedRoute>
        }/>

        <Route path="/hr-dashboard" element={
          <ProtectedRoute allowedRole="hr">
            <HRDashboard />
          </ProtectedRoute>
        }/>

        <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
        <Route path="/applications" element={<ProtectedRoute><Applications /></ProtectedRoute>} />
        <Route path="/add-job" element={<ProtectedRoute allowedRole="hr"><AddJob /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute allowedRole="hr"><Reports /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute allowedRole="employee"><Profile /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
