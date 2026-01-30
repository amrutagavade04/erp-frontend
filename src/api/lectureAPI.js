import axiosInstance from "./axiosInstance";


// Get all lectures
export const createLecture = (formData) =>
  axiosInstance.post("/lecture/create", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const getLectures = () =>
  axiosInstance.get("/lecture/get");

// Get a single lecture
export const getLecture = (id) =>
  axiosInstance.get(`/lecture/get/${id}`);

// Update lecture
export const updateLecture = (id, data) =>
  axiosInstance.put(`/lecture/${id}`, data);

// Delete lecture
export const deleteLecture = (id) =>
  axiosInstance.delete(`/lecture/${id}`);

export const getMyLectures = () =>
  axiosInstance.get("/lectures/my");
