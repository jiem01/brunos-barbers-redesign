import { useEffect, useState } from 'react'

function readHash() {
  const raw = window.location.hash.replace(/^#/, '')
  return raw === '' ? '/' : raw
}

export function useHashRoute() {
  const [route, setRoute] = useState(readHash)

  useEffect(() => {
    function handleHashChange() {
      setRoute(readHash())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  return route
}
