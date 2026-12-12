
import api from "./api";

export const getFinePayments = async () => {
    const response = await api.get("/fine-payments");
    return response.data;
};

export const getFinePayment = async (id) => {
    const response = await api.get(`/fine-payments/${id}`);
    return response.data;
};

export const createFinePayment = async (data) => {
    const response = await api.post("/fine-payments", data);
    return response.data;
};

export const updateFinePayment = async (id, data) => {
    const response = await api.put(`/fine-payments/${id}`, data);
    return response.data;
};

export const deleteFinePayment = async (id) => {
    const response = await api.delete(`/fine-payments/${id}`);
    return response.data;
};
