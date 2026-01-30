import React, { useEffect, useState } from "react";
import { getMyAttendance } from "../api/attendanceAPI";
import { getUserFromToken } from "../api/auth";

const Attendence = () => {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await getMyAttendance();
        setRecords(res.data.records);
      } catch (error) {
        console.error("Attendance load error:", error);
      }
    };

    fetchAttendance();
  }, []);

  return (
   <div className="container mt-4">

  {/* Header */}
  <div className="d-flex justify-content-between align-items-center mb-3">
    <h2 className="text-success fw-bold">My Attendance</h2>
    <span className="text-muted small">
      Total Records: {records.length}
    </span>
  </div>

  <div className="card shadow-sm border-0 rounded-4">
    <div className="card-body p-0">

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-success text-center">
            <tr>
              <th>Date</th>
              <th>Batch</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center text-muted py-4">
                  No attendance records available 📅
                </td>
              </tr>
            ) : (
              records.map((r) => (
                <tr key={r._id}>
                  <td className="text-center">
                    {new Date(r.date).toLocaleDateString()}
                  </td>

                  <td className="text-center fw-semibold">
                    {r.batchNo}
                  </td>

                  <td className="text-center">
                    <span
                      className={`badge px-3 py-2 ${
                        r.status === "Present"
                          ? "bg-success"
                          : r.status === "Absent"
                          ? "bg-danger"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  </div>
</div>
  );
};

export default Attendence;
