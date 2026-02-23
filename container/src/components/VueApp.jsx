import { useEffect, useRef } from 'react'
import { createApp } from 'vue'

export default function VueApp({ component }) {
  const ref = useRef(null)

  useEffect(() => {
    const app = createApp(component)
    app.mount(ref.current)
    return () => app.unmount()
  }, [])

  return <div ref={ref} />
}