import { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Dashboard() {
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [loadingAttendance, setLoadingAttendance] = useState(false);
  const [loadingLeaves, setLoadingLeaves] = useState(false);

  useEffect(() => {
    fetchAttendance();
    fetchLeaves();
  }, []);

  const fetchAttendance = async () => {
    try {
      setLoadingAttendance(true);
      const res = await api.get("/attendance/me");
      setAttendance(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch attendance");
    } finally {
      setLoadingAttendance(false);
    }
  };

  const fetchLeaves = async () => {
    try {
      setLoadingLeaves(true);
      const res = await api.get("/leave/me");
      setLeaves(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch leaves");
    } finally {
      setLoadingLeaves(false);
    }
  };

  const markAttendance = async () => {
    try {
      setLoadingAttendance(true);
      await api.post("/attendance/mark");
      toast.success("Attendance marked successfully");
      fetchAttendance();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to mark attendance");
    } finally {
      setLoadingAttendance(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Employee Dashboard</h1>

        {/* Attendance Section */}
        <section className="mb-8 bg-white p-6 rounded shadow-md">
          <h2 className="text-xl font-semibold mb-2">Mark Attendance</h2>
          <button
            onClick={markAttendance}
            disabled={loadingAttendance}
            className={`px-4 py-2 rounded text-white font-medium ${
              loadingAttendance ? "bg-gray-400" : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {loadingAttendance ? "Marking..." : "Mark Attendance"}
          </button>

          <h3 className="mt-4 font-semibold">My Attendance Records</h3>
          <ul className="list-disc pl-5 mt-2">
            {attendance.length === 0 ? (
              <li>No attendance records yet.</li>
            ) : (
              attendance.map((a) => (
                <li key={a._id}>
                  {new Date(a.date).toLocaleDateString()} → {a.status}
                </li>
              ))
            )}
          </ul>
        </section>

        {/* Leave Records Section */}
        <section className="mb-8 bg-white p-6 rounded shadow-md">
          <h2 className="text-xl font-semibold mb-2">My Leave Records</h2>
          {loadingLeaves ? (
            <p>Loading leaves...</p>
          ) : leaves.length === 0 ? (
            <p>No leave records yet.</p>
          ) : (
            <ul className="list-disc pl-5 mt-2">
              {leaves.map((l) => (
                <li key={l._id}>
                  {new Date(l.startDate).toLocaleDateString()} - {new Date(l.endDate).toLocaleDateString()} → {l.status} ({l.reason})
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
