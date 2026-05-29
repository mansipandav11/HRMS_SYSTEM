import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

const Employees = () => {

  const [employees, setEmployees] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  const [editId, setEditId] = useState(null);

  const [search, setSearch] = useState("");

  /* =========================
     GET EMPLOYEES
  ========================= */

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

  useEffect(() => {
    getEmployees();
  }, []);

  /* =========================
     ADD + UPDATE
  ========================= */

  const saveEmployee = async () => {

    if (!name || !email || !department) {
      alert("Fill all fields");
      return;
    }

    try {

      if (editId) {

        await axios.put(
          `http://localhost:5000/employees/${editId}`,
          {
            name,
            email,
            department,
          }
        );

        alert("Updated Successfully");

      } else {

        await axios.post(
          "http://localhost:5000/employees",
          {
            name,
            email,
            department,
          }
        );

        alert("Added Successfully");
      }

      setName("");
      setEmail("");
      setDepartment("");
      setEditId(null);

      getEmployees();

    } catch (err) {
      console.log(err);

      alert("Error");
    }
  };

  /* =========================
     DELETE
  ========================= */

  const deleteEmployee = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/employees/${id}`
      );

      alert("Deleted Successfully");

      getEmployees();

    } catch (err) {
      console.log(err);
    }
  };

  /* =========================
     EDIT
  ========================= */

  const editEmployee = (emp) => {
    setEditId(emp.id);

    setName(emp.name);
    setEmail(emp.email);
    setDepartment(emp.department);
  };

  return (
    <Layout>

      <h2>Employees</h2>

      {/* SEARCH */}

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search Employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FORM */}

      <input
        className="form-control mb-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />

      <button
        className="btn btn-primary mb-3"
        onClick={saveEmployee}
      >
        {editId ? "Update Employee" : "Add Employee"}
      </button>

      {/* TABLE */}

      <table className="table table-bordered">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {employees
            .filter((emp) =>
              emp.name
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((emp) => (

              <tr key={emp.id}>

                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>

                <td>

                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => editEmployee(emp)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteEmployee(emp.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}

        </tbody>

      </table>

    </Layout>
  );
};

export default Employees;