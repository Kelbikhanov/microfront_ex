import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Home() {
  const [count, setCount] = useState(window.__sharedCount ?? 0)

  useEffect(() => {
    function onUpdate(e) { setCount(e.detail) }
    window.addEventListener('counter:update', onUpdate)
    return () => window.removeEventListener('counter:update', onUpdate)
  }, [])

  return (
    <div className="home">
      <h1 className="home-title">Microfrontend<br />Container</h1>
      <p className="home-sub">Счётчик из Front One: <strong>{count}</strong></p>
      <div className="home-cards">
        <Link to="/front-one" className="card">
          <span className="card-tag">React</span>
          <h2>Front One</h2>
          <p>React-приложение с счётчиком — меняй значение здесь</p>
        </Link>
        <Link to="/front-two" className="card">
          <span className="card-tag">Vue</span>
          <h2>Front Two</h2>
          <p>Vue-приложение — отображает счётчик из Front One</p>
        </Link>
      </div>
    </div>
  )
}