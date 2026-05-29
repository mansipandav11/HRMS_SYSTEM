import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginUser = async () => {

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {

      const res = await axios.post("http://localhost:5000/login", {
        email,
        password
      });

      localStorage.setItem("login", "true");
      localStorage.setItem("userId", res.data.user.id);
      localStorage.setItem("role", res.data.user.role);

      

      if (res.data.user.role === "Admin") {
        navigate("/dashboard");
      } else {
        navigate("/employee-dashboard");
      }

    } catch (err) {
      alert("Invalid email or password");
      console.log(err);
    }
  };

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card p-4 shadow">

            <h3 className="text-center mb-3">
              HRMS Login
            </h3>

            <input
              type="email"
              className="form-control mb-2"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="btn btn-primary w-100"
              onClick={loginUser}
            >
              Login
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;