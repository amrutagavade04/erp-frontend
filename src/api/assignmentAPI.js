import axiosInstance from "./axiosInstance";

// GET all assignments
export const getAssignments = () =>
  axiosInstance.get("/assignments/get");

// GET a single assignment
export const getAssignment = (id) =>
  axiosInstance.get(`/assignments/get/${id}`);

// CREATE a new assignment
export const createAssignment = (data) =>
  axiosInstance.post("/assignments/create", data);

// UPDATE an assignment
export const deleteAssignment = (id) =>
  axiosInstance.delete(`/assignments/${id}`);

export const updateAssignment = (id, data) =>
  axiosInstance.put(`/assignments/${id}`, data);

export const getMyAssignments = () =>
  axiosInstance.get("/assignments/my-assignments");

export const getMyAssignmentsteacher = () =>
  axiosInstance.get("/assignments/my-assignments"); 


export const getAssignmentSubmissions = (assignmentId) =>
  axiosInstance.get(`/assignments/submissions/${assignmentId}`);


export const submitAssignment = (data) =>
  axiosInstance.post("/assignments/submit", data);