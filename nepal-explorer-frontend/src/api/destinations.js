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
