import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(window.__sharedCount ?? 0)

  function update(val) {
    window.__sharedCount = val
    setCount(val)
    window.dispatchEvent(new CustomEvent('counter:update', { detail: val }))
  }

  return (
    <div>
      <h1>Front One (React)</h1>
      <p>Счётчик: {count}</p>
      <button onClick={() => update(count + 1)}>+1</button>
      <button onClick={() => update(count - 1)}>-1</button>
    </div>
  )
}