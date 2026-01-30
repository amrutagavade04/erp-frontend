import React, { useEffect, useState } from "react";
import {
  createBatch,
  getAllBatches,
  getBatchStudents,
  deleteBatch,
} from "../api/batchAPI";

const AdminBatches = () => {
  const [batchNo, setBatchNo] = useState("");
  const [batches, setBatches] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState("");

  const loadBatches = async () => {
    const res = await getAllBatches();
    setBatches(res.data.batches);
  };

  useEffect(() => {
    loadBatches();
  }, []);

  const handleCreate = async () => {
    if (!batchNo) return alert("Enter batch number");
    await createBatch({ batchNo });
    setBatchNo("");
    loadBatches();
  };

  const viewStudents = async (batch) => {
    const res = await getBatchStudents(batch);
    setStudents(res.data.students);
    setSelectedBatch(batch);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete batch?")) return;
    await deleteBatch(id);
    loadBatches();
    setStudents([]);
  };

  return (
    <div className="container-fluid mt-4 p-5">
  <div className="card shadow-sm border-0">

    {/* Header */}
    <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
      <h5 className="mb-0"> Admin – Batches</h5>
      <span className="badge bg-light text-success">
        Total: {batches.length}
      </span>
    </div>

    {/* Body */}
    <div className="card-body">

      {/* Create Batch */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="input-group shadow-sm">
            <input
              className="form-control"
              placeholder="Enter Batch No (e.g. B61)"
              value={batchNo}
              onChange={(e) => setBatchNo(e.target.value)}
            />
            <button className="btn btn-primary" onClick={handleCreate}>
               Create
            </button>
          </div>
        </div>
      </div>

      {/* Batch Table */}
      <div className="table-responsive">
        <table className="table table-hover align-middle text-center">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Batch</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {batches.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-muted py-4">
                  No batches created
                </td>
              </tr>
            ) : (
              batches.map((b, index) => (
                <tr key={b._id}>
                  <td className="fw-bold">{index + 1}</td>

                  <td>
                    <span className="badge bg-info text-dark px-3 py-2">
                      {b.batchNo}
                    </span>
                  </td>

                  <td>
                    <button
                      className="btn btn-outline-primary btn-sm me-2"
                      onClick={() => viewStudents(b.batchNo)}
                    >
                       View Students
                    </button>

                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(b._id)}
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

      {/* Students List */}
      {selectedBatch && (
        <div className="card mt-4 shadow-sm">
          <div className="card-header bg-light">
            <h6 className="mb-0">
              🎓 Students – Batch <span className="text-success">{selectedBatch}</span>
            </h6>
          </div>

          <ul className="list-group list-group-flush">
            {students.length === 0 ? (
              <li className="list-group-item text-muted">
                No students in this batch
              </li>
            ) : (
              students.map((s) => (
                <li
                  key={s._id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <strong>{s.name}</strong>
                    <div className="text-muted small">{s.email}</div>
                  </div>

                  <span className="badge bg-secondary">
                    {s.role || "Student"}
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>
      )}

    </div>
  </div>
</div>
  );
};

export default AdminBatches;
