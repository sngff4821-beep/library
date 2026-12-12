
import api from "./api";

export const getBookRequestStatuses = async () => {
    const response = await api.get("/book-request-statuses");
    return response.data;
};

export const getBookRequestStatus = async (id) => {
    const response = await api.get(`/book-request-statuses/${id}`);
    return response.data;
};

export const createBookRequestStatus = async (data) => {
    const response = await api.post("/book-request-statuses", data);
    return response.data;
};

export const updateBookRequestStatus = async (id, data) => {
    const response = await api.put(`/book-request-statuses/${id}`, data);
    return response.data;
};

export const deleteBookRequestStatus = async (id) => {
    const response = await api.delete(`/book-request-statuses/${id}`);
    return response.data;
};
