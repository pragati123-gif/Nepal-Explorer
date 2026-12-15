import { api } from "./client";

export function getDestinations({ search = "", category = "" } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) {
    params.set("search", search.trim());
  }
  if (category && category !== "All") {
    params.set("category", category);
  }
  const query = params.toString();
  return api(`/destinations${query ? `?${query}` : ""}`);
}

export function createDestination(data) {
  return api("/destinations", { method: "POST", body: data });
}

export function updateDestination(id, data) {
  return api(`/destinations/${id}`, { method: "PUT", body: data });
}

export function deleteDestination(id) {
  return api(`/destinations/${id}`, { method: "DELETE" });
}
