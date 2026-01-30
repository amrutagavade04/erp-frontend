import React, { useEffect, useState } from "react";
import { getLectures } from "../api/lectureAPI";

const Lectures = () => {
  const [lectures, setLectures] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const loadLectures = async () => {
      try {
        const res = await getLectures();
        setLectures(res.data.lectures);
      } catch (error) {
        console.error("Error loading lectures:", error);
      }
    };
    loadLectures();
  }, []);

  return (
    <div className="container mt-4">

  {/* Header */}
  <div className="d-flex justify-content-between align-items-center mb-3">
    <h2 className="text-success fw-bold">My Lectures</h2>
    <span className="text-muted small">
      Total Lectures: {lectures.length}
    </span>
  </div>

  <div className="card shadow-sm border-0 rounded-4">
    <div className="card-body p-0">

      <div className="table-responsive">
        <table className="table table-hover align-middle text-center mb-0">
          <thead className="table-success">
            <tr>
              <th>SR NO</th>
              <th>TOPIC</th>
              <th>DATE</th>
              <th>BATCH</th>
              <th>VIDEO</th>
            </tr>
          </thead>

          <tbody>
            {lectures.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-muted py-4">
                  No lectures available 🎥
                </td>
              </tr>
            ) : (
              lectures.map((l, index) => (
                <tr key={l._id}>
                  <td className="fw-semibold">{index + 1}</td>

                  <td className="text-start fw-semibold">
                    {l.title}
                  </td>

                  <td>
                    {l.date
                      ? new Date(l.date).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "-"}
                  </td>

                  <td>
                    <span className="badge bg-secondary px-3">
                      {l.batchNo || "-"}
                    </span>
                  </td>

                  <td>
                    {l.recordingUrl ? (
                      <button
                        className="btn btn-outline-primary btn-sm px-3"
                        onClick={() => setSelectedVideo(l.recordingUrl)}
                      >
                        ▶ Play
                      </button>
                    ) : (
                      <span className="text-muted">-</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  </div>

  {/* ================= VIDEO MODAL ================= */}
  {selectedVideo && (
    <div
      className="modal fade show"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.6)" }}
    >
      <div className="modal-dialog modal-xl modal-dialog-centered">
        <div className="modal-content rounded-4 shadow-lg">

          <div className="modal-header">
            <h5 className="modal-title fw-bold">Lecture Video</h5>
            <button
              className="btn-close"
              onClick={() => setSelectedVideo(null)}
            ></button>
          </div>

          <div className="modal-body bg-dark text-center">
            <video
              width="100%"
              controls
              autoPlay
              style={{ borderRadius: "10px" }}
            >
              <source src={selectedVideo} type="video/mp4" />
            </video>
          </div>

        </div>
      </div>
    </div>
  )}
</div>

  );
};

export default Lectures;
