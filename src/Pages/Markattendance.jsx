import React, { useState } from "react";
import { getStudentsByBatch } from "../api/studentAPI";
import { markAttendance } from "../api/attendanceAPI";

const MarkAttendance = () => {
  const [batchNo, setBatchNo] = useState("");
  const [date, setDate] = useState("");
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Load students by batch
  const loadStudents = async () => {
    if (!batchNo) {
      alert("Please enter batch number");
      return;
    }

    try {
      setLoading(true);
      const res = await getStudentsByBatch(batchNo);

      setStudents(res.data.students);

      // default attendance = Present
      const initialRecords = res.data.students.map((s) => ({
        studentId: s._id,
        status: "Present",
      }));

      setRecords(initialRecords);
    } catch (error) {
      console.error("Load students error:", error);
      alert("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Submit attendance (DATE WISE)
  const submitAttendance = async () => {
    if (!batchNo || !date) {
      alert("Batch and date are required");
      return;
    }

    try {
      const payload = {
        batchNo,
        date,
        records,
      };

      console.log("Sending attendance payload 👉", payload);

      await markAttendance(payload);

      alert("Attendance marked successfully ✅");

      // reset
      setStudents([]);
      setRecords([]);
      setBatchNo("");
      setDate("");
    } catch (error) {
      console.error("Attendance submit error:", error);
      alert("Failed to submit attendance");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">

          <h3 className="text-success fw-bold mb-4">
            Mark Attendance (Date Wise)
          </h3>

          {/* ================= FILTERS ================= */}
          <div className="row mb-4">
            <div className="col-md-4">
              <label className="form-label fw-semibold">
                Batch No
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="B61"
                value={batchNo}
                onChange={(e) => setBatchNo(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">
                Attendance Date
              </label>
              <input
                type="date"
                className="form-control"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="col-md-3 d-flex align-items-end">
              <button
                className="btn btn-primary w-100"
                onClick={loadStudents}
              >
                {loading ? "Loading..." : "Load Students"}
              </button>
            </div>
          </div>

          {/* ================= STUDENTS TABLE ================= */}
          {students.length > 0 && (
            <>
              <table className="table table-bordered text-center">
                <thead className="table-success">
                  <tr>
                    <th>#</th>
                    <th>Student Name</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, index) => (
                    <tr key={s._id}>
                      <td>{index + 1}</td>
                      <td className="fw-semibold">{s.name}</td>
                      <td>
                        <select
                          className="form-select w-auto mx-auto"
                          value={records[index]?.status}
                          onChange={(e) => {
                            const updated = [...records];
                            updated[index] = {
                              studentId: s._id,
                              status: e.target.value,
                            };
                            setRecords(updated);
                          }}
                        >
                          <option value="Present">Present</option>
                          <option value="Absent">Absent</option>
                          <option value="Excused">Excused</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* ================= SUBMIT BUTTON ================= */}
              <div className="text-end mt-3">
                <button
                  className="btn btn-success px-4"
                  onClick={submitAttendance}
                >
                  Submit Attendance
                </button>
              </div>
            </>
          )}

          {students.length === 0 && !loading && (
            <p className="text-muted text-center mt-4">
              No students loaded
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarkAttendance;
