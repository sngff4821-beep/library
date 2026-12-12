
import api from "./api";

export const getBookIssues = async () => {
    const response = await api.get("/book-issues");
    return response.data;
};

export const getBookIssue = async (id) => {
    const response = await api.get(`/book-issues/${id}`);
    return response.data;
};

export const createBookIssue = async (data) => {
    const response = await api.post("/book-issues", data);
    return response.data;
};

export const updateBookIssue = async (id, data) => {
    const response = await api.put(`/book-issues/${id}`, data);
    return response.data;
};

export const deleteBookIssue = async (id) => {
    const response = await api.delete(`/book-issues/${id}`);
    return response.data;
};
