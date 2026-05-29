import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

const Payroll = () => {

  const [payroll, setPayroll] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [employeeId, setEmployeeId] = useState("");
  const [basicSalary, setBasicSalary] = useState("");
  const [bonus, setBonus] = useState("");

  /* =====================
     GET EMPLOYEES
  ===================== */
  const getEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/employees");
      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  /* =====================
     GET PAYROLL
  ===================== */
  const getPayroll = async () => {
    try {
      const res = await axios.get("http://localhost:5000/payroll");
      setPayroll(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getEmployees();
    getPayroll();
  }, []);

  /* =====================
     ADD PAYROLL
  ===================== */
  const addPayroll = async () => {

    if (!employeeId || !basicSalary) {
      alert("Please fill required fields");
      return;
    }

    try {

      await axios.post("http://localhost:5000/payroll", {
        employee_id: employeeId,
        basic_salary: basicSalary,
        bonus: bonus || 0
      });

      alert("Payroll Added");

      setEmployeeId("");
      setBasicSalary("");
      setBonus("");

      getPayroll();

    } catch (err) {
      console.log(err);
      alert("Error adding payroll");
    }
  };

  /* =====================
     DELETE PAYROLL
  ===================== */
  const deletePayroll = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/payroll/${id}`);
      alert("Payroll Deleted");
      getPayroll();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout>

      <div className="container mt-4">

        <h2 className="mb-4">Payroll Module</h2>

        {/* EMPLOYEE SELECT */}
        <select
          className="form-control mb-3"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        >
          <option value="">Select Employee</option>

          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.id} - {emp.name}
            </option>
          ))}
        </select>

        {/* BASIC SALARY */}
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Basic Salary"
          value={basicSalary}
          onChange={(e) => setBasicSalary(e.target.value)}
        />

        {/* BONUS */}
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Bonus"
          value={bonus}
          onChange={(e) => setBonus(e.target.value)}
        />

        {/* ADD BUTTON */}
        <button
          className="btn btn-primary mb-4"
          onClick={addPayroll}
        >
          Add Payroll
        </button>

        {/* TABLE */}
        <table className="table table-bordered">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Employee ID</th>
              <th>Employee Name</th>
              <th>Basic Salary</th>
              <th>Bonus</th>
              <th>Total Salary</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {payroll.map((p) => (
              <tr key={p.id}>

                <td>{p.id}</td>
                <td>{p.employee_id}</td>
                <td>{p.name}</td>
                <td>₹ {p.basic_salary}</td>
                <td>₹ {p.bonus}</td>
                <td>
                  ₹ {Number(p.basic_salary) + Number(p.bonus || 0)}
                </td>

                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deletePayroll(p.id)}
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

export default Payroll;