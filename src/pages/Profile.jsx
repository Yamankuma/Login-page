import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState({});

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      alert("Please login first.");
      navigate("/");
    } else {
      setUser(storedUser);
    }
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(user));
    alert("Profile Updated!");
  };

  const logout = () => {
    navigate("/");
    alert("Logged out!");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center " style={{ minHeight: "100vh", position: "relative", left:"550px"}}>

      <div className="card shadow-lg p-4" style={{ width: "450px" }}>
        <h2 className="text-center fw-bold mb-4">My Profile</h2>

        <div className="mb-3">
          <label className="form-label fw-semibold">Full Name</label>
          <input
            className="form-control form-control-lg"
            name="name"
            value={user.name || ""}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>
          <input
            className="form-control form-control-lg"
            name="email"
            value={user.email || ""}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Password</label>
          <input
            type="password"
            className="form-control form-control-lg"
            name="password"
            value={user.password || ""}
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-primary w-100 btn-lg mb-2" onClick={handleSave}>
          Save Changes
        </button>

        <button className="btn btn-danger w-100 btn-lg" onClick={logout}>
          Logout
        </button>
      </div>

    </div>
  );
}

export default Profile;


