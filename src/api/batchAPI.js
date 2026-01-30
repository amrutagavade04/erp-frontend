import axiosInstance from "./axiosInstance";

export const createBatch = (data) =>
  axiosInstance.post("/batches/create", data);

export const getAllBatches = () =>
  axiosInstance.get("/batches/all");

export const getBatchStudents = (batchNo) =>
  axiosInstance.get(`/batches/students/${batchNo}`);

export const deleteBatch = (id) =>
  axiosInstance.delete(`/batches/${id}`);
