
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  House,
  ShoppingBag,
  Info,
  Mail,
  Search,
  ShoppingCart
} from 'lucide-react'

import './Navbar.css'

function Navbar({ cart, search, setSearch }) {

  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    navigate('/products')
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        Purple Store
      </Link>

      <ul className="nav-links">

        <li>
          <Link to="/">
            <House size={18} />
            Home
          </Link>
        </li>

        <li>
          <Link to="/products">
            <ShoppingBag size={18} />
            Shop
          </Link>
        </li>

        <li>
          <Link to="/about">
            <Info size={18} />
            About
          </Link>
        </li>

        <li>
          <Link to="/contact">
            <Mail size={18} />
            Contact
          </Link>
        </li>

      </ul>

      <form className="search-form" onSubmit={handleSearch}>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            className="clear-search"
          >
            ✕
          </button>
        )}

        <button type="submit" className="search-btn">
          <Search size={18} />
          Search
        </button>

      </form>

      <Link to="/cart" className="cart-btn">
        <ShoppingCart size={20} />
        Cart ({cartCount})
      </Link>

    </nav>
  )
}

export default Navbar
