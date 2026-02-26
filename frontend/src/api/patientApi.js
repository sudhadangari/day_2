import axios from "axios";

const API_URL = "http://localhost:5000/patients";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export const getPatients = () => api.get("/");

export const addPatient = (patient) => api.post("/", patient);

export const deletePatient = (id) => api.delete(`/${id}`);

export default api;