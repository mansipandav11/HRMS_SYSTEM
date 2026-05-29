import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {

  const [employees, setEmployees] = useState(0);
  const [salary, setSalary] = useState(0);
  const [present, setPresent] = useState(0);

  const navigate = useNavigate();

  /* =========================
     LOGIN PROTECTION
  ========================= */
  useEffect(() => {

    const login = localStorage.getItem("login");

    if (!login) {
      navigate("/");
    }

  }, [navigate]);

  /* =========================
     GET DASHBOARD DATA
  ========================= */
  const getData = async () => {

    try {

      const emp = await axios.get(
        "http://localhost:5000/dashboard/employees-count"
      );

      const sal = await axios.get(
        "http://localhost:5000/dashboard/total-salary"
      );

      const att = await axios.get(
        "http://localhost:5000/dashboard/present-today"
      );

      setEmployees(emp.data.total || 0);
      setSalary(sal.data.total || 0);
      setPresent(att.data.total || 0);

    } catch (err) {

      console.log("Dashboard Error:", err.message);

    }
  };

  useEffect(() => {
    getData();
  }, []);

  /* =========================
     LOGOUT
  ========================= */
  const logout = () => {

    localStorage.removeItem("login");

    navigate("/");

  };

  return (
    <Layout>

      {/* TOP HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h2 className="fw-bold">
            HRMS Dashboard
          </h2>

          <p className="text-muted">
            Welcome to Human Resource Management System
          </p>

        </div>

        {/* LOGOUT BUTTON */}
        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>

      </div>

      {/* DASHBOARD CARDS */}
      <div className="row">

        {/* EMPLOYEES */}
        <div className="col-md-4 mb-4">

          <div className="card shadow border-0 p-4 text-center">

            <h5>Total Employees</h5>

            <h1 className="mt-3">
              {employees}
            </h1>

          </div>

        </div>

        {/* SALARY */}
        <div className="col-md-4 mb-4">

          <div className="card shadow border-0 p-4 text-center">

            <h5>Total Salary</h5>

            <h1 className="mt-3">
              ₹ {salary}
            </h1>

          </div>

        </div>

        {/* PRESENT */}
        <div className="col-md-4 mb-4">

          <div className="card shadow border-0 p-4 text-center">

            <h5>Present Today</h5>

            <h1 className="mt-3">
              {present}
            </h1>

          </div>

        </div>

      </div>

    </Layout>
  );
};

export default Dashboard;