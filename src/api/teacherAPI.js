import axiosInstance from "./axiosInstance";

// Get teacher's own lectures
export const getMyLectures = () =>
  axiosInstance.get("/teacher/myLectures");

// Get teacher's own assignments
export const getMyAssignments = () =>
  axiosInstance.get("/teacher/myAssignments");
