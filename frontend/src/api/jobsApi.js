import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/api",
});

export const getJobs = (params) => api.get("/jobs", { params }).then((r) => r.data);
export const getStats = () => api.get("/jobs/stats").then((r) => r.data);
export const createJob = (data) => api.post("/jobs", data).then((r) => r.data);
export const updateJob = (id, data) => api.put(`/jobs/${id}`, data).then((r) => r.data);
export const deleteJob = (id) => api.delete(`/jobs/${id}`).then((r) => r.data);

export const getErrorMessage = (err) =>
  err.response?.data?.message || "Cannot reach the server. Is the backend running?";