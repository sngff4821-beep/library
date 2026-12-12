
import api from "./api";

export const getMemberStatuses = async () => {
    const response = await api.get("/member-statuses");
    return response.data;
};

export const getMemberStatus = async (id) => {
    const response = await api.get(`/member-statuses/${id}`);
    return response.data;
};

export const createMemberStatus = async (data) => {
    const response = await api.post("/member-statuses", data);
    return response.data;
};

export const updateMemberStatus = async (id, data) => {
    const response = await api.put(`/member-statuses/${id}`, data);
    return response.data;
};

export const deleteMemberStatus = async (id) => {
    const response = await api.delete(`/member-statuses/${id}`);
    return response.data;
};
