import axiosInstance from "./axiosInstance";

export const registerUser = (data) =>
  axiosInstance.post("/students/register", data);


export const loginUser = (data) =>
  axiosInstance.post("/students/login", data);


export const getAllStudents = () =>
  axiosInstance.get("/students/allUsers");


export const getStudent = (id) =>
  axiosInstance.get(`/students/${id}`);

export const getStudentsByBatch = (batchNo) =>
  axiosInstance.get(`/students/byBatch/${batchNo}`);
