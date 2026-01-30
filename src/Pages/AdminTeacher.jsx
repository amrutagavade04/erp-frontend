import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

const AdminTeachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTeachers = async () => {
    try {
      const res = await axiosInstance.get("/students/allUsers");

      // 👉 only teachers
      const onlyTeachers = res.data.users.filter(
        (u) => u.role === "Teacher"
      );

      setTeachers(onlyTeachers);
    } catch (error) {
      console.error("Error loading teachers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this teacher?")) return;

    try {
      await axiosInstance.delete(`/students/${id}`);
      loadTeachers();
    } catch (error) {
      console.error("Delete teacher error:", error);
      alert("Delete failed");
    }
  };

  useEffect(() => {
    loadTeachers();
  }, []);

  if (loading) {
    return <p className="text-center mt-4">Loading teachers...</p>;
  }

  return (
   <div className="container-fluid mt-4 p-5">
  <div className="card shadow-sm border-0">

    {/* Header */}
    <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
      <h5 className="mb-0">Admin – Teachers</h5>
      <span className="badge bg-light text-success">
        Total: {teachers.length}
      </span>
    </div>

    {/* Body */}
    <div className="card-body">
      <div className="table-responsive">
        <table className="table table-hover align-middle text-center">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {teachers.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-muted py-4">
                  No teachers found
                </td>
              </tr>
            ) : (
              teachers.map((t, index) => (
                <tr key={t._id}>
                  <td className="fw-bold">{index + 1}</td>

                  <td className="fw-semibold">{t.name}</td>

                  <td className="text-muted">{t.email}</td>

                  <td>
                    <span className="badge bg-warning text-dark px-3">
                      {t.role}
                    </span>
                  </td>

                  <td>
                    <button
                      className="btn btn-outline-danger btn-sm px-3"
                      onClick={() => handleDelete(t._id)}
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

export default AdminTeachers;
