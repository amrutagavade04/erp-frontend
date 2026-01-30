import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaClipboardList,
  FaCalendarCheck,
  FaVideo,
} from "react-icons/fa";

import { getAssignments } from "../api/assignmentAPI";
import { getMyAttendance } from "../api/attendanceAPI";
import { getLectures } from "../api/lectureAPI";
import './dashboard.css'

const Dashboard = () => {
  const [assignments, setAssignments] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [lectures, setLectures] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const assignRes = await getAssignments();
        setAssignments(assignRes.data.assignments || []);

        const attRes = await getMyAttendance();
        setAttendance(attRes.data.records || []);

        const lectureRes = await getLectures();
        setLectures(lectureRes.data.lectures || []);
      } catch (error) {
        console.error("Dashboard load error:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="fw-bold text-success mb-4"> Dashboard Overview</h2>

      <div className="row g-4">

        {/* Assignments */}
        <div className="col-md-4">
          <div
            className="card shadow-lg text-white h-60 dashboard-card bg-gradient-primary"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/assignments")}
          >
            <div className="card-body text-center">
              <FaClipboardList size={20} className="mb-3" />
              <h5 className="fw-bold">Assignments</h5>
              <p className="display-8 fw-bold">{assignments.length}</p>
             
            </div>
          </div>
        </div>

        {/* Attendance */}
        <div className="col-md-4">
          <div className="card shadow-lg text-white h-60 dashboard-card bg-gradient-success"
          style={{cursor:"pointer"}}
          onClick={()=> navigate("/attendance")}>
            <div className="card-body text-center">
              <FaCalendarCheck size={20} className="mb-3" />
              <h5 className="fw-bold">My Attendance</h5>
              <p className="display-8 fw-bold">{attendance.length}</p>
            
            </div>
          </div>
        </div>

        {/* Lectures */}
        <div className="col-md-4">
          <div
            className="card shadow-lg text-white h-60 dashboard-card bg-gradient-info"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/lectures")}
          >
            <div className="card-body text-center">
              <FaVideo size={20} className="mb-3" />
              <h5 className="fw-bold">Lectures</h5>
              <p className="display-8 fw-bold">{lectures.length}</p>
             
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
