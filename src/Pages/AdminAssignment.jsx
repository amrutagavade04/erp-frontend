import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

const AdminAssignments = () => {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = async () => {
    try {
      const res = await axiosInstance.get("/assignments/get");
      setAssignments(res.data.assignments);
    } catch (err) {
      console.error("Load assignments error:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete assignment?")) return;
    await axiosInstance.delete(`/assignments/${id}`);
    loadAssignments();
  };

  return (
    <div className="container-fluid mt-4 p-5">
  <div className="card shadow-sm border-0">

    {/* Header */}
    <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
      <h5 className="mb-0">All Assignments</h5>
      <span className="badge bg-light text-success">
        Total: {assignments.length}
      </span>
    </div>

    {/* Body */}
    <div className="card-body p-0">

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0 text-center">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Batch</th>
              <th>Teacher</th>
              <th>Due Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {assignments.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-muted py-4">
                  No assignments found
                </td>
              </tr>
            ) : (
              assignments.map((a, index) => (
                <tr key={a._id}>
                  <td className="fw-bold">{index + 1}</td>

                  <td className="text-start">
                    <strong>{a.title}</strong>
                  </td>

                  <td>
                    <span className="badge bg-info text-dark px-3">
                      {a.batchNo || "-"}
                    </span>
                  </td>

                  <td>
                    <span className="badge bg-secondary">
                      {a.teacherId?.name || "N/A"}
                    </span>
                  </td>

                  <td>
                    {a.dueDate ? (
                      <span className="text-nowrap">
                        {new Date(a.dueDate).toLocaleDateString("en-GB")}
                      </span>
                    ) : (
                      "-"
                    )}
                  </td>

                  <td>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(a._id)}
                    >
                       Delete
                    </button>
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

export default AdminAssignments;
