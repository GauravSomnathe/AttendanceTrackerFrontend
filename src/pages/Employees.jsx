import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function Employees() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => { fetchEmployees(); }, []);

  const fetchEmployees = async () => {
    const res = await api.get("/auth/users");
    setEmployees(res.data);
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-xl font-bold">All Employees</h2>
        <ul>
          {employees.map((u) => (
            <li key={u._id}>
              {u.email} - {u.role}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Employees;
