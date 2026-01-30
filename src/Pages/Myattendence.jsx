import React, { useEffect, useState } from "react";
import { getMyAttendance } from "../api/attendanceAPI";

const Attendance = () => {
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyAttendance()
      .then(res => {
        setRecords(res.data.records);
      })
      .catch(err => {
        console.error(err);
        setError("Unable to load attendance");
      });
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-success mb-3">My Attendance</h2>

      {error && <p className="text-danger">{error}</p>}

      <table className="table table-bordered table-striped">
        <thead className="table-success text-center">
          <tr>
            <th>Date</th>
            <th>Status</th>
            <th>Batch</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {records.length === 0 ? (
            <tr>
              <td colSpan="3">No attendance records</td>
            </tr>
          ) : (
            records.map((r) => (
              <tr key={r._id}>
                <td>{new Date(r.date).toLocaleDateString()}</td>
                <td>
                  <span className={
                    r.status === "Present"
                      ? "badge bg-success"
                      : r.status === "Absent"
                      ? "badge bg-danger"
                      : "badge bg-warning"
                  }>
                    {r.status}
                  </span>
                </td>
                <td>{r.batchNo}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Attendance;
