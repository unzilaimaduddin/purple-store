
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './components/Home'
import Products from './components/Products'
import ProductDetails from './components/ProductDetails'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import About from './components/About'
import Contact from './components/Contact'

function App() {
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')

  return (
    <BrowserRouter>

      <Navbar
        cart={cart}
        search={search}
        setSearch={setSearch}
      />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/products"
          element={
            <Products
              cart={cart}
              setCart={setCart}
              search={search}
            />
          }
        />

        {/* Temporary Route Test */}


        <Route
          path="/product/:id"
          element={<ProductDetails cart={cart} setCart={setCart} />}
        />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route
          path="/cart"
          element={<Cart cart={cart} setCart={setCart} />}
        />

        <Route
          path="/checkout"
          element={<Checkout cart={cart} setCart={setCart} />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App
