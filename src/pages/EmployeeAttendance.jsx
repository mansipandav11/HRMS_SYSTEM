import React, { useEffect, useState } from "react";
import axios from "axios";

const EmployeeAttendance = () => {

  const [data, setData] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {

    const load = async () => {

      const res = await axios.get(
        `http://localhost:5000/employee/attendance/${userId}`
      );

      setData(res.data);
    };

    if (userId) load();

  }, [userId]);

  return (
    <div>
      <h2>My Attendance</h2>

      <table border="1">
        <tr>
          <th>ID</th>
          <th>Date</th>
          <th>Status</th>
        </tr>

        {data.map((a) => (
          <tr key={a.id}>
            <td>{a.id}</td>
            <td>{a.date}</td>
            <td>{a.status}</td>
          </tr>
        ))}
      </table>

    </div>
  );
};

export default EmployeeAttendance;