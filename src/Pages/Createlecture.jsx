import React, { useState } from "react";
import { createLecture } from "../api/lectureAPI";

const Createlecture = () => {
  const [form, setForm] = useState({
    title: "",
    batchNo: "",
    date: "",
    recordingUrl: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("batchNo", form.batchNo);
    formData.append("date", form.date);
    formData.append("video", form.video);  // 👈 IMPORTANT

    await createLecture(formData);
    alert("Lecture uploaded successfully!");
  };



  return (
   <div className="container mt-5">
  <div className="row justify-content-center">
    <div className="col-md-6 col-lg-5">
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">

          {/* Header */}
          <h3 className="text-center text-success fw-bold mb-4">
            Create Lecture
          </h3>

          <form onSubmit={handleSubmit}>

            {/* Topic */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Lecture Topic
              </label>
              <input
                name="title"
                placeholder="Enter lecture topic"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            {/* Batch */}
            <div className="mb-3">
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

            {/* Date */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Lecture Date
              </label>
              <input
                type="date"
                name="date"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            {/* Video Upload */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Upload Lecture Video
              </label>
              <input
                type="file"
                accept="video/*"
                className="form-control"
                onChange={(e) =>
                  setForm({ ...form, video: e.target.files[0] })
                }
                required
              />
              <div className="form-text">
                Supported formats: MP4, WebM
              </div>
            </div>

            {/* Submit */}
            <div className="d-grid">
              <button className="btn btn-success btn-lg">
                Create Lecture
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

export default Createlecture;
