import React from "react";
import { FaUserCircle, FaSignOutAlt, FaBars } from "react-icons/fa";
import './navbar.css'

const Navbar = ({ toggleSidebar }) => {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location = "/";
  };

  return (
    <>
   <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm px-3">
  <div className="container-fluid">

    {/* ================= LEFT : LOGO ================= */}
    <div className="d-flex align-items-center gap-2">
      <img
        src="https://loop360.wisdomsprouts.in/assets/ws-BqeqQyyk.png"
        alt="Logo"
        className="rounded"
        style={{ height: "45px", width: "45px", objectFit: "contain" }}
      />
      <span className="fw-bold fs-5 text-primary d-none d-md-block">
        Student ERP
      </span>
    </div>

    {/* ================= RIGHT : USER ================= */}
    <div className="d-flex align-items-center gap-3 ms-auto">

      {/* User info */}
      <div className="d-flex align-items-center gap-2">
        <FaUserCircle className="fs-3 text-secondary" />
        <div className="d-none d-md-block">
          {/* <div className="fw-semibold lh-1">{user?.name}</div>
          <small className="text-muted">{user?.role}</small> */}
        </div>
      </div>

      {/* Logout */}
      <button
        className="btn btn-outline-danger btn-sm d-flex align-items-center gap-1"
        onClick={handleLogout}
      >
        <FaSignOutAlt />
        <span className="d-none d-md-inline">Logout</span>
      </button>

    </div>
  </div>
</nav>
</>

  );
};

export default Navbar;
