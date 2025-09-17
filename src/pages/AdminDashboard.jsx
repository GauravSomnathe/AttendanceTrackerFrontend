import { useState, useEffect, useCallback } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Memoized function for fetching both employee and leave data
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [employeesRes, leavesRes] = await Promise.all([
        api.get("/employees"),
        api.get("/leave/all"),
      ]);
      setEmployees(employeesRes.data);
      setLeaves(leavesRes.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load dashboard data. Please try again later.");
      toast.error(err.response?.data?.message || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch data on initial component mount
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Handle leave status updates with optimistic UI changes
  const updateLeaveStatus = async (leaveId, status) => {
    try {
      await api.put(`/leave/${leaveId}`, { status });
      toast.success(`Leave request ${status.toLowerCase()}!`);
      // Update local state instead of re-fetching all data
      setLeaves(
        leaves.map((leave) =>
          leave._id === leaveId ? { ...leave, status } : leave
        )
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update leave");
    }
  };

  // Render a loading or error state for the entire dashboard
  if (loading) {
    return (
      <>
        <Navbar />
        <div className="p-6 max-w-5xl mx-auto text-center">
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="p-6 max-w-5xl mx-auto text-center">
          <p className="text-red-500 font-semibold">{error}</p>
        </div>
      </>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>

        {/* Employees Section */}
        <section className="mb-8 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">All Employees</h2>
          {employees.length === 0 ? (
            <p className="text-gray-500 italic">No employee data available.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto border-collapse border border-gray-300">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-600">Name</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-600">Email</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-600">Role</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-600">Late Count</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp) => (
                    <tr key={emp._id} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 text-gray-800">{emp.name}</td>
                      <td className="border border-gray-300 px-4 py-2 text-gray-800">{emp.email}</td>
                      <td className="border border-gray-300 px-4 py-2 text-gray-800 capitalize">{emp.role}</td>
                      <td className="border border-gray-300 px-4 py-2 text-gray-800">{emp.lateCount || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Leave Requests Section */}
        <section className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Leave Requests</h2>
          {leaves.length === 0 ? (
            <p className="text-gray-500 italic">No leave requests found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto border-collapse border border-gray-300">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-600">Employee</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-600">Reason</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-600">Start Date</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-600">End Date</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-600">Status</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leaves.map((leave) => (
                    <tr key={leave._id} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 text-gray-800">{leave.user.name}</td>
                      <td className="border border-gray-300 px-4 py-2 text-gray-800">{leave.reason}</td>
                      <td className="border border-gray-300 px-4 py-2 text-gray-800">{new Date(leave.startDate).toLocaleDateString()}</td>
                      <td className="border border-gray-300 px-4 py-2 text-gray-800">{new Date(leave.endDate).toLocaleDateString()}</td>
                      <td className="border border-gray-300 px-4 py-2 capitalize">
                        <span
                          className={`
                            inline-block px-2 py-1 text-xs font-semibold rounded-full
                            ${leave.status === 'Approved' ? 'bg-green-100 text-green-800' : ''}
                            ${leave.status === 'Rejected' ? 'bg-red-100 text-red-800' : ''}
                            ${leave.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : ''}
                          `}
                        >
                          {leave.status}
                        </span>
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {leave.status === "Pending" && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => updateLeaveStatus(leave._id, "Approved")}
                              className="px-3 py-1 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => updateLeaveStatus(leave._id, "Rejected")}
                              className="px-3 py-1 text-sm bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default AdminDashboard;