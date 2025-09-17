import { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function LeaveRequests() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const res = await api.get("/leave"); // admin endpoint
      setLeaves(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch leaves");
    }
  };

  const handleApprove = async (id) => {
    try {
      await api.patch(`/leave/${id}/approve`);
      toast.success("Leave approved");
      fetchLeaves();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to approve leave");
    }
  };

  const handleReject = async (id) => {
    try {
      await api.patch(`/leave/${id}/reject`);
      toast.success("Leave rejected");
      fetchLeaves();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to reject leave");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto bg-white shadow-md rounded">
        <h1 className="text-2xl font-bold mb-4">Leave Requests</h1>
        <table className="w-full table-auto border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">Employee</th>
              <th className="border px-4 py-2">Reason</th>
              <th className="border px-4 py-2">Start Date</th>
              <th className="border px-4 py-2">End Date</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((l) => (
              <tr key={l._id}>
                <td className="border px-4 py-2">{l.employee?.name || "N/A"}</td>
                <td className="border px-4 py-2">{l.reason}</td>
                <td className="border px-4 py-2">{new Date(l.startDate).toLocaleDateString()}</td>
                <td className="border px-4 py-2">{new Date(l.endDate).toLocaleDateString()}</td>
                <td className="border px-4 py-2">{l.status}</td>
                <td className="border px-4 py-2 space-x-2">
                  {l.status === "Pending" && (
                    <>
                      <button
                        onClick={() => handleApprove(l._id)}
                        className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(l._id)}
                        className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeaveRequests;
