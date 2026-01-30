import React, { useEffect, useState } from "react";
import {
  getMyAssignmentsteacher,
  getAssignmentSubmissions,
  deleteAssignment,
} from "../api/assignmentAPI";

const TeacherAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔹 Load teacher assignments
  const loadAssignments = async () => {
    try {
      const res = await getMyAssignmentsteacher();
      setAssignments(res.data.assignments || []);
    } catch (err) {
      console.error("Load assignments error:", err);
    }
  };

  useEffect(() => {
    loadAssignments();
  }, []);

  // 🔹 View student submissions
  const handleViewStudents = async (assignmentId) => {
    try {
      setLoading(true);
      const res = await getAssignmentSubmissions(assignmentId);
      setSelectedAssignment(res.data.assignment);
    } catch (err) {
      console.error("View students error:", err);
      alert("Failed to load student submissions");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Delete assignment
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this assignment?")) {
      return;
    }

    try {
      await deleteAssignment(id);
      alert("Assignment deleted");
      loadAssignments();
      setSelectedAssignment(null);
    } catch (err) {
      console.error("Delete error:", err);
      alert("Delete failed");
    }
  };

  return (
    <div className="container mt-4">

      {/* ================= PAGE HEADER ================= */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-success fw-bold">
          My Assignments
        </h2>

        <span className="badge bg-success fs-6">
          Total: {assignments.length}
        </span>
      </div>

      {/* ================= ASSIGNMENT LIST ================= */}
      {assignments.length === 0 ? (
        <div className="alert alert-light text-center shadow-sm">
          No assignments created yet
        </div>
      ) : (
        assignments.map((a) => (
          <div
            key={a._id}
            className="card mb-3 shadow-sm border-0 rounded-3"
          >
            <div className="card-body">

              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h5 className="fw-bold mb-1">{a.title}</h5>

                  <p className="mb-1 text-muted">
                    Batch: <b>{a.batchNo}</b>
                  </p>

                  <p className="mb-0 text-muted">
                    Due Date:{" "}
                    {new Date(a.dueDate).toLocaleDateString()}
                  </p>
                </div>

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => handleViewStudents(a._id)}
                  >
                    View Students
                  </button>


                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleDelete(a._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))
      )}

      {/* ================= STUDENT SUBMISSIONS ================= */}
      {selectedAssignment && (
        <div className="card mt-5 shadow-sm border-0 rounded-3">
          <div className="card-body">

            <h4 className="mb-3 fw-bold">
              Student Submissions –{" "}
              <span className="text-primary">
                {selectedAssignment.title}
              </span>
            </h4>

            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border text-success"></div>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-bordered table-striped align-middle">
                  <thead className="table-success text-center">
                    <tr>
                      <th>Student Name</th>
                      <th>Status</th>
                      <th>Submitted At</th>
                    </tr>
                  </thead>

                  <tbody>
                    {selectedAssignment.submissions &&
                      selectedAssignment.submissions.length > 0 ? (
                      selectedAssignment.submissions.map((s) => (
                        <tr key={s._id}>
                          <td className="fw-semibold">
                            {s.student?.name}
                          </td>
                          <td className="text-center">
                            <span className="badge bg-success">
                              COMPLETED
                            </span>
                          </td>
                          <td className="text-center">
                            {new Date(s.submittedAt).toLocaleString()}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="3"
                          className="text-center text-muted"
                        >
                          No student has submitted this assignment yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </div>
      )}

    </div>

  );
};

export default TeacherAssignments;
