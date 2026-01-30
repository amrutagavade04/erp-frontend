import React, { useState } from "react";
import { registerUser } from "../api/studentAPI";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    address: "",
    role: "Student", // default
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      alert("Registered successfully!");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center align-items-center vh-100">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg">
            <div className="card-body p-4">
              <h2 className="text-center mb-4">Create Your Account</h2>

              {error && (
                <div className="alert alert-danger text-center">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    name="name"
                    className="form-control"
                    placeholder="Enter your name"
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter email"
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter password"
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Contact Number</label>
                  <input
                    name="contactNumber"
                    className="form-control"
                    placeholder="Enter contact number"
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <input
                    name="address"
                    className="form-control"
                    placeholder="Enter address"
                    onChange={handleChange}
                  />
                </div>
                 <div className="mb-3">
                 <label className="form-label">Batch no</label>
                <input
                  type="text"
                  name="batchNo"
                   className="form-control"
                  value={setForm.batchNo}
                  onChange={handleChange}
                  placeholder="Enter Batch Number"
                />
                </div>

                <div className="mb-3">
                  <label className="form-label">Choose Role</label>
                  <select
                    name="role"
                    className="form-select"
                    onChange={handleChange}
                  >
                    <option value="Student">Student</option>
                    <option value="Trainer">Trainer</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>

                <div className="d-grid mt-4">
                  <button className="btn btn-success btn-lg" type="submit">
                    Register
                  </button>
                </div>
              </form>

            </div>
          </div>

          <p className="text-center mt-3 text-muted">
            Already registered? <a href="/login">Login here</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
