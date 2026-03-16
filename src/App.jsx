import { Route, Routes, Link } from 'react-router-dom'
import Home from './pages/Home'
import Movie from './pages/Movie'
import './App.css'

export default function App() {
  return (
    <>
      <header><nav><Link to="/"><h1>De beste filmene</h1></Link></nav></header>
      <main><Routes>
        <Route index element={<Home />} />
        <Route path="/:movie" element={<Movie />} />
      </Routes></main>
    </>
  )
}