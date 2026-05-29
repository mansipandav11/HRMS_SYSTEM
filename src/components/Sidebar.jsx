import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div
      className="text-white p-3"
      style={{
        width: "250px",
        height: "100vh",
        backgroundColor: "#1F2937"
      }}
    >
      <h3 className="mb-4">HRMS</h3>

      <ul className="list-unstyled">

        <li className="mb-3">
          <Link
            to="/dashboard"
            className="text-white text-decoration-none"
          >
            Dashboard
          </Link>
        </li>

        <li className="mb-3">
          <Link
            to="/employees"
            className="text-white text-decoration-none"
          >
            Employees
          </Link>
        </li>

        <li className="mb-3">
          <Link
            to="/attendance"
            className="text-white text-decoration-none"
          >
            Attendance
          </Link>

        </li>


        <li className="mb-3">
          <Link
            to="/payroll"
            className="text-white text-decoration-none"
          >
            Payroll
          </Link>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;