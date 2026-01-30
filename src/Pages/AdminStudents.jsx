import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadStudents = async () => {
    try {
      const res = await axiosInstance.get("/students/allUsers");
      // sirf students filter
      const onlyStudents = res.data.users.filter(
        (u) => u.role === "Student"
      );
      setStudents(onlyStudents);
    } catch (error) {
      console.error("Error loading students:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await axiosInstance.delete(`/students/${id}`);
      loadStudents();
    } catch (error) {
      console.error("Delete student error:", error);
      alert("Delete failed");
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  if (loading) {
    return <p className="text-center mt-4">Loading students...</p>;
  }

  return (
   <div className="container-fluid mt-4 p-5">
  <div className="card shadow-sm border-0">
    
    {/* Header */}
    <div className="card-header bg-success text-white d-flex justify-content-between align-items-center ">
      <h5 className="mb-0">Admin – Students</h5>
      <span className="badge bg-light text-success">
        Total: {students.length}
      </span>
    </div>

    {/* Table */}
    <div className="card-body">
      <div className="table-responsive">
        <table className="table table-hover align-middle text-center">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Batch</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-muted py-4">
                  No students found
                </td>
              </tr>
            ) : (
              students.map((s, index) => (
                <tr key={s._id}>
                  <td>
                    <span className="fw-bold">{index + 1}</span>
                  </td>

                  <td>
                    <div className="fw-semibold">{s.name}</div>
                  </td>

                  <td className="text-muted">{s.email}</td>

                  <td>
                    <span className="badge bg-info text-dark">
                      {s.batchNo || "N/A"}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        s.role === "Admin"
                          ? "bg-danger"
                          : s.role === "Teacher"
                          ? "bg-warning text-dark"
                          : "bg-primary"
                      }`}
                    >
                      {s.role}
                    </span>
                  </td>

                  <td>
                    <button
                      className="btn btn-outline-danger btn-sm px-3"
                      onClick={() => handleDelete(s._id)}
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

export default AdminStudents;
