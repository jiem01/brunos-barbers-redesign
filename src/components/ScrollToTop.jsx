import { useEffect } from 'react'

function ScrollToTop({ route }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  return null
}

export default ScrollToTop
