import axiosInstance from "./axiosInstance";
import { getUserFromToken } from "./auth";
// ✅ Teacher marks attendance
export const markAttendance = (data) =>
  axiosInstance.post("/attendance/mark", data);

// ✅ Student sees own attendance


// ✅ Teacher/Admin view batch attendance (optional)
export const getAttendanceByBatch = (batchNo, date) =>
  axiosInstance.get(`/attendance/batch/${batchNo}/${date}`);


export const getMyAttendance = () =>
  axiosInstance.get("/attendance/my");


export const getBatchAttendance = (batchNo, date) =>
  axiosInstance.get(`/attendance/batch/${batchNo}/${date}`);
