import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaClipboardList,
  FaVideo,
  FaCalendarCheck,
  FaCog,
} from "react-icons/fa";

const AdminSidebar = () => {
  return (
    <div className="sidebar bg-white border-end vh-100 p-3">
      <h5 className="text-center mb-4 text-primary">ADMIN PANEL</h5>

      <NavLink to="/admin/dashboard" className="nav-link mb-2">
        <FaTachometerAlt className="me-2" /> Dashboard
      </NavLink>

      <NavLink to="/admin/students" className="nav-link mb-2">
        <FaUserGraduate className="me-2" /> Students
      </NavLink>

      <NavLink to="/admin/teachers" className="nav-link mb-2">
        <FaChalkboardTeacher className="me-2" /> Teachers
      </NavLink>

      <NavLink to="/admin/courses" className="nav-link mb-2">
        <FaBook className="me-2" /> Courses
      </NavLink>

      <NavLink to="/admin/batches" className="nav-link mb-2">
        <FaBook className="me-2" /> Batches
      </NavLink>

      <NavLink to="/admin/assignments" className="nav-link mb-2">
        <FaClipboardList className="me-2" /> Assignments
      </NavLink>

      <NavLink to="/admin/lectures" className="nav-link mb-2">
        <FaVideo className="me-2" /> Lectures
      </NavLink>

      <NavLink to="/admin/attendance" className="nav-link mb-2">
        <FaCalendarCheck className="me-2" /> Attendance
      </NavLink>

      <NavLink to="/admin/settings" className="nav-link mb-2">
        <FaCog className="me-2" /> Settings
      </NavLink>
    </div>
  );
};

export default AdminSidebar;
