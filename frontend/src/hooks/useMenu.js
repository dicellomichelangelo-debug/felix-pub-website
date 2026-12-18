import { useEffect, useState } from 'react'
import { getMenu } from '../api/menuApi'

export function useMenu() {
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getMenu()
      .then(setMenu)
      .catch(() => setError('Non riusciamo a caricare il menu. Riprova più tardi.'))
      .finally(() => setLoading(false))
  }, [])

  return { menu, loading, error }
}