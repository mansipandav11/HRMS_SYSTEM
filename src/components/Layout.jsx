import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Layout = ({ children }) => {

  const location = useLocation();
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  /* =========================
     LOGOUT
  ========================= */
  const logout = () => {
    localStorage.removeItem("login");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (

    <div className="container-fluid">

      <div className="row">

        {/* SIDEBAR */}
        <div className="col-md-2 bg-dark text-white min-vh-100 p-3">

          <h3 className="text-center mb-4">
            HRMS
          </h3>

          <ul className="nav flex-column">

            {/* ================= ADMIN MENU ================= */}
            {role === "Admin" && (
              <>
                <li className="nav-item mb-2">
                  <Link
                    to="/dashboard"
                    className={`nav-link text-white ${location.pathname === "/dashboard"

                      }`}
                  >
                    Dashboard
                  </Link>
                </li>

                <li className="nav-item mb-2">
                  <Link
                    to="/employees"
                    className={`nav-link text-white ${location.pathname === "/employees"

                      }`}
                  >
                    Employees
                  </Link>
                </li>

                <li className="nav-item mb-2">
                  <Link
                    to="/attendance"
                    className={`nav-link text-white ${location.pathname === "/attendance"

                      }`}
                  >
                    Attendance
                  </Link>
                </li>

                {/* PAYROLL UNDER ATTENDANCE */}
                <li className="nav-item mb-2 ">
                  <Link
                    to="/payroll"
                    className={`nav-link text-white ${location.pathname === "/payroll"}`}
                  >
                    Payroll
                  </Link>
                </li>
              </>
            )}

            {/* ================= EMPLOYEE MENU ================= */}
            {role === "employee" && (
              <>
                <li className="nav-item mb-2">
                  <Link
                    to="/employee-dashboard"
                    className={`nav-link text-white ${location.pathname === "/employee-dashboard"
                        ? "bg-primary rounded"
                        : ""
                      }`}
                  >
                    My Dashboard
                  </Link>
                </li>

                <li className="nav-item mb-2">
                  <Link
                    to="/employee-dashboard"
                    className="nav-link text-white"
                  >
                    My Attendance
                  </Link>
                </li>

                <li className="nav-item mb-2">
                  <Link
                    to="/employee-dashboard"
                    className="nav-link text-white"
                  >
                    My Salary
                  </Link>
                </li>
              </>
            )}

            {/* LOGOUT */}
            <li className="nav-item mt-4">
              <button
                className="btn btn-danger w-100"
                onClick={logout}
              >
                Logout
              </button>
            </li>

          </ul>

        </div>

        {/* MAIN CONTENT */}
        <div className="col-md-10 p-4">
          {children}
        </div>

      </div>

    </div>
  );
};

export default Layout;