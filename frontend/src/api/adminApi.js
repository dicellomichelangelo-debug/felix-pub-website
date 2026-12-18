const API_URL = import.meta.env.VITE_API_URL
const TOKEN_KEY = 'felix-token'

export const getToken = () => sessionStorage.getItem(TOKEN_KEY)
export const isLoggedIn = () => !!getToken()
export const logout = () => sessionStorage.removeItem(TOKEN_KEY)

export async function login(username, password) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  if (!res.ok) {
    throw new Error(res.status === 401 ? 'Credenziali non valide' : 'Errore del server')
  }
  const data = await res.json()
  sessionStorage.setItem(TOKEN_KEY, data.token)
}

async function authFetch(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
      ...options.headers,
    },
  })

  // token scaduto o non valido: si torna al login
  if (res.status === 401 || res.status === 403) {
    logout()
    window.location.href = '/admin/login'
    throw new Error('Sessione scaduta')
  }
  if (!res.ok) throw new Error('Errore del server')
  return res.status === 204 ? null : res.json()
}

export const getAdminMenu = () => authFetch('/api/admin/menu')

export const updateItem = (id, item) =>
  authFetch(`/api/admin/items/${id}`, { method: 'PUT', body: JSON.stringify(item) })

export const createItem = (item) =>
  authFetch('/api/admin/items', { method: 'POST', body: JSON.stringify(item) })

export const deleteItem = (id) =>
  authFetch(`/api/admin/items/${id}`, { method: 'DELETE' })
export async function uploadImage(file) {
  const body = new FormData()
  body.append('file', file)

  // niente Content-Type: lo imposta il browser per i file
  const res = await fetch(`${API_URL}/api/admin/images`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${getToken()}` },
    body,
  })

  if (res.status === 401 || res.status === 403) {
    logout()
    window.location.href = '/admin/login'
    throw new Error('Sessione scaduta')
  }
  if (res.status === 413) throw new Error('File troppo grande (massimo 10 MB)')
  if (res.status === 400) throw new Error('Formato non supportato (usa JPG, PNG o WEBP)')
  if (!res.ok) throw new Error('Caricamento non riuscito')

  return (await res.json()).url
}