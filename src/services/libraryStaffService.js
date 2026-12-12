
import api from "./api";

export const getLibraryStaff = async () => {
    const response = await api.get("/library-staff");
    return response.data;
};

export const getLibraryStaffById = async (id) => {
    const response = await api.get(`/library-staff/${id}`);
    return response.data;
};

export const createLibraryStaff = async (data) => {
    const response = await api.post("/library-staff", data);
    return response.data;
};

export const updateLibraryStaff = async (id, data) => {
    const response = await api.put(`/library-staff/${id}`, data);
    return response.data;
};

export const deleteLibraryStaff = async (id) => {
    const response = await api.delete(`/library-staff/${id}`);
    return response.data;
};
