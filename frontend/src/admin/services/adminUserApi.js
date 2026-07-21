import api from "../../services/api";

export const suspendUser = (userId, reason) =>
  api.put(`/admin/users/${userId}/suspend`, { reason });

export const unsuspendUser = (userId) =>
  api.put(`/admin/users/${userId}/unsuspend`, {});

export const getUsers = () =>
  api.get(`/admin/users`);

export const getUserById = (userId) =>
  api.get(`/admin/users/${userId}`);