
import api from "./api";

export const getBookRequests = async () => {
    const response = await api.get("/book-requests");
    return response.data;
};

export const getBookRequest = async (id) => {
    const response = await api.get(`/book-requests/${id}`);
    return response.data;
};

export const createBookRequest = async (data) => {
    const response = await api.post("/book-requests", data);
    return response.data;
};

export const updateBookRequest = async (id, data) => {
    const response = await api.put(`/book-requests/${id}`, data);
    return response.data;
};

export const deleteBookRequest = async (id) => {
    const response = await api.delete(`/book-requests/${id}`);
    return response.data;
};
