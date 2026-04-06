import { useEffect, useState } from 'react'

export function useRouter() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname)
    }

    window.addEventListener('popstate', handleLocationChange)
    window.addEventListener('routerchange', handleLocationChange)

    return () => {
      window.removeEventListener('popstate', handleLocationChange)
      window.removeEventListener('routerchange', handleLocationChange)
    }
  }, [])

  const navigateTo = path => {
    window.history.pushState({}, '', path)
    window.dispatchEvent(new Event('routerchange')) // own event
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  const getTravelSlug = () => {
    return currentPath.split('/').filter(Boolean)[1]
  }

  return {
    currentPath,
    navigateTo,
    getTravelSlug
  }
}