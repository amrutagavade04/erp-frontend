import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaClipboardList } from "react-icons/fa";

import { getMyAssignments } from "../api/assignmentAPI";
import { getMyLectures } from "../api/lectureAPI";
import { getAttendanceByBatch } from "../api/attendanceAPI";
import { getUserFromToken } from "../api/auth";

const TeacherDashboard = () => {
  const user = getUserFromToken(); // ✅ FIX 1

  const [assignments, setAssignments] = useState([]);
  const [lectures, setLectures] = useState([]);
  const [attendanceList, setAttendanceList] = useState([]);
  const [batchNo, setBatchNo] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const aRes = await getMyAssignments();
        setAssignments(aRes.data.assignments || []);

        const lRes = await getMyLectures();
        setLectures(lRes.data.lectures || []);
      } catch (err) {
        console.error("TeacherDashboard error:", err);
      }
    };
    loadData();
  }, []);

  const handleBatchChange = async () => {
    try {
      const today = new Date().toISOString().split("T")[0]; // ✅ FIX 4
      const res = await getAttendanceByBatch(batchNo, today);
      setAttendanceList(res.data.records || []);
    } catch (err) {
      console.error("Attendance fetch error:", err);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Teacher Dashboard</h2>

      {/* Create Assignment */}
      <div className="p-3 mb-3 bg-light border rounded">
        <h5>Create Assignment</h5>
        <NavLink to="/create-assignment" className="btn btn-primary">
          Go to Create Assignment
        </NavLink>
      </div>

      {/* Attendance */}
      <div className="p-3 mb-3 bg-light border rounded">
        <h5>View Attendance by Batch</h5>

        <input
          type="text"
          placeholder="Enter Batch No"
          value={batchNo}
          onChange={(e) => setBatchNo(e.target.value)}
          className="form-control mb-2"
        />

        {user?.role === "Teacher" && (
          <button className="btn btn-success mb-2" onClick={handleBatchChange}>
            Load Attendance
          </button>
        )}

        {attendanceList.map((att) => (
          <div key={att._id} className="border-bottom py-1">
            {att.studentName} — <strong>{att.status}</strong>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="row">
        <div className="col-md-6">
          <h5>My Assignments</h5>
          <ul>
            {assignments.map((a) => (
              <li key={a._id}>{a.title}</li>
            ))}
          </ul>

          <NavLink to="/teacher/assignments" className="btn btn-outline-primary">
            <FaClipboardList className="me-2" />
            Manage Assignments
          </NavLink>
        </div>

        <div className="col-md-6">
          <h5>My Lectures</h5>
          <ul>
            {lectures.map((l) => (
              <li key={l._id}>{l.title}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
