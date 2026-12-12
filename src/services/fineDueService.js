
import api from "./api";

export const getFineDues = async () => {
    const response = await api.get("/fine-dues");
    return response.data;
};

export const getFineDue = async (id) => {
    const response = await api.get(`/fine-dues/${id}`);
    return response.data;
};

export const createFineDue = async (data) => {
    const response = await api.post("/fine-dues", data);
    return response.data;
};

export const updateFineDue = async (id, data) => {
    const response = await api.put(`/fine-dues/${id}`, data);
    return response.data;
};

export const deleteFineDue = async (id) => {
    const response = await api.delete(`/fine-dues/${id}`);
    return response.data;
};
    