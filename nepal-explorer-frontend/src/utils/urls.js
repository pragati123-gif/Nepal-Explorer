const UPLOADS_URL =
  import.meta.env.VITE_UPLOADS_URL || "http://localhost:8000/uploads";

export function uploadUrl(path) {
  return `${UPLOADS_URL}/${path}`;
}
