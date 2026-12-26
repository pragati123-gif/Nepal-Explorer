import { api } from "./client";

export function getUsers() {
  return api("/users");
}

export function getUser(id) {
  return api(`/users/${id}`);
}

export function createUser(formData) {
  return api("/users", { method: "POST", body: formData });
}

export function updateUser(id, formData) {
  return api(`/users/${id}`, { method: "PUT", body: formData });
}

export function deleteUser(id) {
  return api(`/users/${id}`, { method: "DELETE" });
}
