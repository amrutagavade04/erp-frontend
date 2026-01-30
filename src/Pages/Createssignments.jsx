import React, { useState } from "react";
import { createAssignment } from "../api/assignmentAPI";

const CreateAssignment = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    batchNo: "",
    dueDate: ""
  });

  const handleChange = (e) => {
    setForm({...form,[e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createAssignment(form);
    alert("Assignment created!");
  };

  return (
   <div className="container mt-4">
  <div className="row justify-content-center">
    <div className="col-md-8 col-lg-6">

      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">

          <h3 className="text-success fw-bold mb-4 text-center">
            Create Assignment
          </h3>

          <form onSubmit={handleSubmit}>

            {/* Title */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Assignment Title
              </label>
              <input
                name="title"
                placeholder="Enter assignment title"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            {/* Description */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Description
              </label>
              <textarea
                name="description"
                placeholder="Enter assignment description"
                className="form-control"
                rows="3"
                onChange={handleChange}
                required
              />
            </div>

            {/* Dates */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Start Date
                </label>
                <input
                  type="date"
                  name="startDate"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Due Date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Batch */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Batch Number
              </label>
              <input
                name="batchNo"
                placeholder="e.g. B61"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            {/* Submit */}
            <div className="d-grid">
              <button className="btn btn-success btn-lg">
                Create Assignment
              </button>
            </div>

          </form>

        </div>
      </div>

    </div>
  </div>
</div>

  );
};

export default CreateAssignment;
