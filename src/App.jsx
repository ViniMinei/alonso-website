import { useState } from 'react'
import './App.scss'
import { Routes, Route, Link } from "react-router-dom"
import Trajectory from './trajectory'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/trajectory">Trajetória</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={
          <div>
            <h1>
              Fernando Alonso
            </h1>
            <p>Fernando Alonso Díaz é um piloto de Fórmula 1 espanhol, 2 vezes campeão do mundo e atualmente compete pela equipe da Aston Martin.</p>
          </div>
        } />
        <Route path="/trajectory" element={<Trajectory />} />
      </Routes>
    </>
  )
}

export default App
