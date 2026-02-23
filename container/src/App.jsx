import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import Nav from './components/Nav'
import FrontTwoWrapper from './components/FrontTwoWrapper'
import Home from './pages/Home'

const FrontOne = lazy(() => import('front_one/App'))

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/front-one" element={
            <Suspense fallback={<div className="loading">Loading...</div>}>
              <FrontOne />
            </Suspense>
          } />
          <Route path="/front-two" element={<FrontTwoWrapper />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App