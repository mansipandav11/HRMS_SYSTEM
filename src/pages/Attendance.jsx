
import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

const Attendance = () => {

  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [employeeId, setEmployeeId] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  const getEmployees = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/employees"
      );

      setEmployees(res.data);

    } catch (err) {

      console.log(err);
    }
  };

  const getAttendance = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/attendance"
      );

      setAttendance(res.data);

    } catch (err) {

      console.log(err);
    }
  };

  useEffect(() => {

    getEmployees();
    getAttendance();

  }, []);

  const addAttendance = async () => {

    if (!employeeId || !date || !status) {

      alert("Please fill all fields");

      return;
    }

    try {

      await axios.post(
        "http://localhost:5000/attendance",
        {
          employee_id: employeeId,
          date,
          status
        }
      );

      alert("Attendance Added");

      setEmployeeId("");
      setDate("");
      setStatus("Present");

      getAttendance();

    } catch (err) {

      console.log(err);

      alert("Error Adding Attendance");
    }
  };

  const deleteAttendance = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/attendance/${id}`
      );

      alert("Attendance Deleted");

      getAttendance();

    } catch (err) {

      console.log(err);
    }
  };

  return (
    <Layout>

      <div className="container mt-4">

        <h2 className="mb-4">
          Attendance Module
        </h2>

        <select
          className="form-control mb-3"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        >

          <option value="">
            Select Employee
          </option>

          {employees.map((emp) => (

            <option
              key={emp.id}
              value={emp.id}
            >
              {emp.id} - {emp.name}
            </option>

          ))}

        </select>

        <input
          type="date"
          className="form-control mb-3"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <select
          className="form-control mb-3"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >

          <option value="Present">
            Present
          </option>

          <option value="Absent">
            Absent
          </option>

        </select>

        <button
          className="btn btn-primary mb-4"
          onClick={addAttendance}
        >
          Add Attendance
        </button>

        <table className="table table-bordered">

          <thead className="table-dark">

            <tr>
              <th>ID</th>
              <th>Employee ID</th>
              <th>Employee Name</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {attendance.map((att) => (

              <tr key={att.id}>

                <td>{att.id}</td>

                <td>{att.employee_id}</td>

                <td>{att.name}</td>

                <td>{att.date}</td>

                <td>{att.status}</td>

                <td>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteAttendance(att.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </Layout>
  );
};

export default Attendance;
