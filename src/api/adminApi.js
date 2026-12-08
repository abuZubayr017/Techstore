import api from "./axios";

export const getAllUsers = () => {
    return api.get("/users");
};

export const changeUserRole = (id, role) => {
    return api.patch(`/users/role/${id}`, { role });
};

export const deleteUser = (id) => {
    return api.delete(`/users/${id}`);
};