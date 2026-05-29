import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EmployeeDashboard = () => {

  const [attendance, setAttendance] = useState([]);
  const [payroll, setPayroll] = useState([]);

  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  /* =====================
     SECURITY CHECK
  ===================== */
  useEffect(() => {

    if (!userId) {
      navigate("/");
    }

    if (role !== "employee") {
      navigate("/dashboard");
    }

  }, [userId, role, navigate]);

  /* =====================
     GET ATTENDANCE
  ===================== */
  const getAttendance = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/employee/attendance/${userId}`
      );
      setAttendance(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  /* =====================
     GET PAYROLL
  ===================== */
  const getPayroll = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/employee/payroll/${userId}`
      );
      setPayroll(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {

    if (userId) {
      getAttendance();
      getPayroll();
    }

  }, [userId]);

  return (
    <div className="container mt-4">

      <h2>Employee Dashboard</h2>

      {/* ================= ATTENDANCE ================= */}
      <h4 className="mt-4">My Attendance</h4>

      <table className="table table-bordered">

        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {attendance.length > 0 ? (
            attendance.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.date}</td>
                <td>{a.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center">
                No Attendance Found
              </td>
            </tr>
          )}

        </tbody>

      </table>

      {/* ================= PAYROLL ================= */}
      <h4 className="mt-5">My Salary</h4>

      <table className="table table-bordered">

        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Basic Salary</th>
            <th>Bonus</th>
            <th>Total Salary</th>
          </tr>
        </thead>

        <tbody>

          {payroll.length > 0 ? (
            payroll.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>₹ {p.basic_salary}</td>
                <td>₹ {p.bonus}</td>
                <td>
                  ₹ {Number(p.basic_salary) + Number(p.bonus)}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No Payroll Found
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
};

export default EmployeeDashboard;