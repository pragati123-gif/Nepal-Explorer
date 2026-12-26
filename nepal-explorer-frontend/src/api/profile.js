import { api } from "./client";

export function getProfile() {
  return api("/profile");
}

export function updateProfile(data) {
  return api("/profile", { method: "PUT", body: data });
}

export function deleteProfile() {
  return api("/profile", { method: "DELETE" });
}

export function uploadAvatar(formData) {
  return api("/profile/avatar", { method: "PUT", body: formData });
}

export function removeAvatar() {
  return api("/profile/avatar", { method: "DELETE" });
}
