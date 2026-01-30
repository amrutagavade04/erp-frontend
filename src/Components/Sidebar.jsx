import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaClipboardList,
  FaCalendarCheck,
  FaVideo,
  FaUser,
  FaUsers,
  FaChalkboardTeacher,
  FaLayerGroup
} from "react-icons/fa";
import './sidebar.css'

function getUserFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}

const Sidebar = () => {
  const user = getUserFromToken();
  const role = user?.role?.toLowerCase();

  return (
    <div className="sidebar bg-white border-end vh-100 p-3 d-flex flex-column">
      <div className="text-center mb-4">
        <div className="fw-bold fs-5">{user?.name || "Guest"}</div>
        <div className="text-muted small">{user?.role || ""}</div>
      </div>

      <nav className="nav flex-column">

        {/* Common */}
        <NavLink to="/dashboard" className="nav-link mb-2">
          <FaTachometerAlt className="me-2" /> Dashboard
        </NavLink>

        {/* ================= TEACHER ================= */}
        {role === "teacher" && (
          <>
            <NavLink to="/create-assignment" className="nav-link mb-2">
              <FaClipboardList className="me-2" /> Create Assignment
            </NavLink>

            <NavLink to="/teacher/assignments" className="nav-link mb-2">
              <FaClipboardList className="me-2" /> My Assignments
            </NavLink>

            <NavLink to="/create-lecture" className="nav-link mb-2">
              <FaVideo className="me-2" /> Create Lecture
            </NavLink>

            <NavLink to="/lectures" className="nav-link mb-2">
              <FaVideo className="me-2" /> My Lectures
            </NavLink>

            <NavLink to="/mark-attendance" className="nav-link mb-2">
              <FaCalendarCheck className="me-2" /> Mark Attendance
            </NavLink>

            <NavLink to="/view-attendance" className="nav-link mb-2">
              <FaCalendarCheck className="me-2" /> View Attendance
            </NavLink>
          </>
        )}

        {/* ================= STUDENT ================= */}
        {role === "student" && (
          <>
            <NavLink to="/assignments" className="nav-link mb-2">
              <FaClipboardList className="me-2" /> My Assignments
            </NavLink>

            <NavLink to="/attendance" className="nav-link mb-2">
              <FaCalendarCheck className="me-2" /> My Attendance
            </NavLink>

            <NavLink to="/lectures" className="nav-link mb-2">
              <FaVideo className="me-2" /> My Lectures
            </NavLink>
          </>
        )}

        {/* ================= ADMIN ================= */}
        {role === "admin" && (
          <>
            <NavLink to="/admin/students" className="nav-link mb-2">
              <FaUsers className="me-2" /> Students
            </NavLink>

            <NavLink to="/admin/teachers" className="nav-link mb-2">
              <FaChalkboardTeacher className="me-2" /> Teachers
            </NavLink>

            <NavLink to="/admin/batches" className="nav-link mb-2">
              <FaLayerGroup className="me-2" /> Batches
            </NavLink>

            <NavLink to="/admin/assignments" className="nav-link mb-2">
              <FaClipboardList className="me-2" /> Assignments
            </NavLink>

            <NavLink to="/admin/attendance" className="nav-link mb-2">
              <FaCalendarCheck className="me-2" /> Attendance
            </NavLink>

           
          </>
        )}
      </nav>

      {/* Logout */}
      <div className="mt-5 pt-2">
        <button
          className="btn btn-danger w-100"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
