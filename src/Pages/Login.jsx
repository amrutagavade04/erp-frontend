import React, { useState } from "react";
import { loginUser } from "../api/studentAPI";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Email & Password are required");
      return;
    }

    try {
      const res = await loginUser(form);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard"); // redirect after login
    } catch (err) {
      setError(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light"
     style={{ background: "linear-gradient(135deg, #e8f5e9, #e3f2fd)" }}>

  <div className="col-md-6 col-lg-4">
    <div className="card border-0 shadow-lg rounded-4">

      <div className="card-body p-4 p-md-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-success">ERP Login</h2>
          <p className="text-muted small">
            Sign in to access your dashboard
          </p>
        </div>

        {error && (
          <div className="alert alert-danger text-center py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="form-floating mb-3">
            <input
              type="email"
              name="email"
              className="form-control rounded-3"
              placeholder="name@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
            <label>Email address</label>
          </div>

          {/* Password */}
          <div className="form-floating mb-3">
            <input
              type="password"
              name="password"
              className="form-control rounded-3"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <label>Password</label>
          </div>

          {/* Button */}
          <div className="d-grid mt-4">
            <button
              type="submit"
              className="btn btn-success btn-lg rounded-3 shadow-sm"
            >
              Login
            </button>
          </div>

        </form>
      </div>
    </div>

    {/* Footer */}
    <p className="text-center mt-4 text-muted small">
      Don’t have an account?
      <a href="/register" className="ms-1 text-success fw-semibold text-decoration-none">
        Register here
      </a>
    </p>
  </div>
</div>

  );
};

export default Login;
