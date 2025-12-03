import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);


  const handleRegister = (e) => {
    e.preventDefault();

    const user = { name, email, password };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Registration Successful!");

    navigate("/");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center " style={{ minHeight: "100vh", position: "relative", left:"550px"}}>

      <div className="card shadow-lg p-4" style={{ width: "420px" }}>
        <h2 className="text-center mb-3 fw-bold">Create Account</h2>
        <p className="text-center text-muted mb-4">Join us by creating your account</p>

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              className="form-control form-control-lg"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter full name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <input
              type="email"
              className="form-control form-control-lg"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              required
            />
          </div>

         
  <label className="form-label fw-semibold">Password</label>
  <input
    type={showPassword ? "text" : "password"}
    className="form-control form-control-lg"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="Create password"
    required
  />

  <button
    type="button"
    className="btn btn-sm btn-secondary mt-2"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "Hide" : "Show"} Password
  </button>

   <br />

          <button className="btn btn-success w-100 btn-lg">Register</button>

          <p className="mt-3 text-center">
            Already have an account?{" "}
            <Link to="/" className="text-decoration-none fw-semibold">
              Login here
            </Link>
          </p>
        </form>
      </div>

    </div>
  );
}

export default Register;

