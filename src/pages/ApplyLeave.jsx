import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import InputField from "../components/InputField";

function ApplyLeave() {
  const [reason, setReason] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!reason || !startDate || !endDate) {
      toast.warning("⚠️ All fields are required");
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      toast.error("❌ Start date cannot be after end date");
      return;
    }

    setLoading(true);
    try {
      // API call
      await api.post("/leave/apply", { reason, startDate, endDate });
      toast.success("✅ Leave applied successfully!");
      // Reset form
      setReason("");
      setStartDate("");
      setEndDate("");
    } catch (err) {
      toast.error(err.response?.data?.message || "❌ Failed to apply leave");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6 max-w-md mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">Apply for Leave</h2>
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg">
          <InputField
            label="Start Date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <InputField
            label="End Date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          <InputField
            label="Reason"
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter reason for leave"
          />
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white font-medium transition ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-md"
            }`}
          >
            {loading ? "Applying..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ApplyLeave;
