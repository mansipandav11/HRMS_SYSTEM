import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Payroll from "./pages/Payroll";
import Login from "./pages/Login";

import EmployeeDashboard from "./pages/EmployeeDashboard";



function App() {
  return (
    <BrowserRouter>
      <Routes>
<Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/payroll" element={<Payroll />} />
        <Route path="/employee-dashboard" element={<EmployeeDashboard />} />

  

      </Routes>
    </BrowserRouter>
  );
}

export default App;