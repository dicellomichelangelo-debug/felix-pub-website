const API_URL = import.meta.env.VITE_API_URL

export function imageUrl(path) {
  if (!path) return null
  return path.startsWith('/uploads/') ? `${API_URL}${path}` : path
}