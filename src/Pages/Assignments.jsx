import React, { useEffect, useState } from "react";
import { getAssignments, submitAssignment } from "../api/assignmentAPI";

const MyAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [text, setText] = useState("");
  const [activeId, setActiveId] = useState(null);

  // 🔐 get logged-in user from token
  const user = JSON.parse(
    atob(localStorage.getItem("token").split(".")[1])
  );

  const loadAssignments = async () => {
    const res = await getAssignments();
    setAssignments(res.data.assignments);
  };

  useEffect(() => {
    loadAssignments();
  }, []);

  const handleSubmit = async (assignmentId) => {
    if (!text.trim()) {
      alert("Please enter your answer");
      return;
    }

    await submitAssignment({
      assignmentId,
      submissionText: text,
    });

    setText("");
    setActiveId(null);
    loadAssignments(); // 🔄 reload to update status
  };

  return (
   <div className="container mt-4">

  {/* Header */}
  <div className="d-flex justify-content-between align-items-center mb-3">
    <h2 className="text-success fw-bold">My Assignments</h2>
    <span className="text-muted small">
      Total: {assignments.length}
    </span>
  </div>

  <div className="card shadow-sm border-0 rounded-4">
    <div className="card-body p-0">

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-success text-center">
            <tr>
              <th>Title</th>
              <th>Due Date</th>
              <th>Status</th>
              <th style={{ width: "30%" }}>Action</th>
            </tr>
          </thead>

          <tbody>
            {assignments.map((a) => {
              // ✅ Check if logged-in student submitted
              const isSubmitted = a.submissions?.some(
                (s) =>
                  s.studentId === user.id ||
                  s.studentId?._id === user.id
              );

              return (
                <tr key={a._id}>
                  <td className="fw-semibold">{a.title}</td>

                  <td className="text-center">
                    {new Date(a.dueDate).toLocaleDateString()}
                  </td>

                  {/* STATUS */}
                  <td className="text-center">
                    <span
                      className={`badge px-3 py-2 ${
                        isSubmitted
                          ? "bg-success"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {isSubmitted ? "COMPLETED" : "PENDING"}
                    </span>
                  </td>

                  {/* ACTION */}
                  <td>
                    {!isSubmitted ? (
                      <>
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => setActiveId(a._id)}
                        >
                          Submit Assignment
                        </button>

                        {activeId === a._id && (
                          <div className="mt-3">
                            <textarea
                              className="form-control mb-2"
                              rows="3"
                              placeholder="Write your answer here..."
                              value={text}
                              onChange={(e) => setText(e.target.value)}
                            />

                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => handleSubmit(a._id)}
                            >
                              Final Submit
                            </button>
                          </div>
                        )}
                      </>
                    ) : (
                      <span className="text-success fw-bold">
                        Submitted ✔
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}

            {/* EMPTY STATE */}
            {assignments.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center text-muted py-4">
                  No assignments assigned yet 
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  </div>
</div>

  );
};

export default MyAssignments;
