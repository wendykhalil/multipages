import { Routes, Route, Link } from 'react-router-dom'

import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Products from './components/Product'

function App() {
  return (
    <>
      {/* NAVIGATION */}
      <nav style={{ display: 'flex', gap: '10px' }}>
        <link to="/">Home</link>
        <link to="/about">About</link>
        <link to="/contact">Contact</link>
        <link to="/products">Products</link>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/products' element={<Products />} />
      </Routes>
    </>
  )
}

export default App