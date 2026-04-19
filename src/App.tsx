import { Routes, Route } from 'react-router-dom'

import Hero from './assets/components/Hero'
import About from './assets/components/About'
import Skills from './assets/components/Skills'
import Projects from './assets/components/Projects'

import Contact from './assets/components/Contact'


function App() {
  return (
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/Projects" element={<Projects />} />

    </Routes>
  )
}

export default App