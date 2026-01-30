import React, { useState } from "react";
import axiosInstance from "../api/axiosInstance";

const AdminAttendance = () => {
  const [batchNo, setBatchNo] = useState("");
  const [date, setDate] = useState("");
  const [records, setRecords] = useState([]);

  const loadAttendance = async () => {
    if (!batchNo || !date) {
      alert("Batch and date required");
      return;
    }

    try {
      const res = await axiosInstance.get(
        `/attendance/batch/${batchNo}/${date}`
      );
      setRecords(res.data.records);
    } catch (err) {
      console.error("Attendance error:", err);
    }
  };

  return (
   <div className="container-fluid mt-4">
  <div className="card shadow-sm border-0">

    {/* Header */}
    <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
      <h5 className="mb-0"> Attendance</h5>
      <span className="badge bg-light text-success">
        Records: {records.length}
      </span>
    </div>

    {/* Filters */}
    <div className="card-body">
      <div className="row g-3 align-items-end mb-3">

        <div className="col-md-3">
          <label className="form-label fw-semibold">Batch No</label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g. B61"
            value={batchNo}
            onChange={(e) => setBatchNo(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <label className="form-label fw-semibold">Date</label>
          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <button
            className="btn btn-primary w-100"
            onClick={loadAttendance}
          >
             Load Attendance
          </button>
        </div>

      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-hover align-middle text-center">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Batch</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-muted py-4">
                  No attendance records found
                </td>
              </tr>
            ) : (
              records.map((r, index) => (
                <tr key={r._id}>
                  <td className="fw-bold">{index + 1}</td>
                  <td className="text-start">{r.studentName}</td>
                  <td>
                    <span className="badge bg-info text-dark px-3">
                      {r.batchNo}
                    </span>
                  </td>
                  <td>
                    {new Date(r.date).toLocaleDateString("en-GB")}
                  </td>
                  <td>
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

export default AdminAttendance;
