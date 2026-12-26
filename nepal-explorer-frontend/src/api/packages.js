import { api } from "./client";

export function getPackages() {
  return api("/packages");
}

export function createPackage(data) {
  return api("/packages", { method: "POST", body: data });
}

export function updatePackage(id, data) {
  return api(`/packages/${id}`, { method: "PUT", body: data });
}

export function deletePackage(id) {
  return api(`/packages/${id}`, { method: "DELETE" });
}

export function bookPackage(id) {
  return api(`/packages/${id}/book`, { method: "POST" });
}

export function cancelPackageBooking(id) {
  return api(`/packages/${id}/book`, { method: "DELETE" });
}

export function getBookedUsers(id) {
  return api(`/packages/${id}/bookings`);
}

export function uploadItinerary(id, formData) {
  return api(`/packages/${id}/itinerary`, { method: "PUT", body: formData });
}

export function removeItinerary(id) {
  return api(`/packages/${id}/itinerary`, { method: "DELETE" });
}

export function itineraryUrl(id) {
  return `${import.meta.env.VITE_API_URL}/packages/${id}/itinerary`;
}
