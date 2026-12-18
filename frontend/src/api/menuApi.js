const API_URL = import.meta.env.VITE_API_URL

export async function getMenu() {
  const response = await fetch(`${API_URL}/api/menu`)
  if (!response.ok) {
    throw new Error('Errore nel caricamento del menu')
  }
  return response.json()
}