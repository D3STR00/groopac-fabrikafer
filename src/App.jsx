import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Groopac from './pages/Groopac.jsx'
import Fabrikafer from './pages/Fabrikafer.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/groopac" element={<Groopac />} />
      <Route path="/fabrikafer" element={<Fabrikafer />} />
    </Routes>
  )
}
