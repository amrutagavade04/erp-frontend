import React, { useState } from "react";
import { getBatchAttendance } from "../api/attendanceAPI";

const ViewAttendance = () => {
  const [batchNo, setBatchNo] = useState("");
  const [date, setDate] = useState("");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadAttendance = async () => {
    if (!batchNo || !date) {
      alert("Batch and date are required");
      return;
    }

    setLoading(true);
    try {
      const res = await getBatchAttendance(batchNo, date);
      setRecords(res.data.records);
    } catch (error) {
      console.error("Load attendance error:", error);
      alert("Failed to load attendance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-success mb-3">View Attendance</h2>

      {/* Filters */}
      <div className="row mb-3">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Batch No (eg. B61)"
            value={batchNo}
            onChange={(e) => setBatchNo(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <button className="btn btn-success w-100" onClick={loadAttendance}>
            Load Attendance
          </button>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-success text-center">
              <tr>
                <th>Student Name</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody className="text-center">
              {records.length === 0 ? (
                <tr>
                  <td colSpan="2" className="text-muted">
                    No records found
                  </td>
                </tr>
              ) : (
                records.map((r) => (
                  <tr key={r._id}>
                    <td>{r.studentName}</td>
                    <td>
                      <span
                        className={`badge ${
                          r.status === "Present"
                            ? "bg-success"
                            : r.status === "Absent"
                            ? "bg-danger"
                            : "bg-warning"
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
      )}
    </div>
  );
};

export default ViewAttendance;
