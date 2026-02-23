import { useState, useEffect } from 'react'
import VueApp from './VueApp'

export default function FrontTwoWrapper() {
  const [FrontTwo, setFrontTwo] = useState(null)

  useEffect(() => {
    import('front_two/App').then((m) => {
      setFrontTwo(() => m.default)
    })
  }, [])

  if (!FrontTwo) {
    return (
      <div className="loading-wrapper">
        <span className="spinner" />
        Loading Front Two...
      </div>
    )
  }

  return <VueApp component={FrontTwo} />
}