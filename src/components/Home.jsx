
import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Sparkles } from 'lucide-react'
import './Home.css'

function Home() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-badge">
          <Sparkles size={16} />
          Welcome to Purple Store
        </span>

        <h1>
          Discover Your <span>Style</span>
        </h1>

        <p>
          Explore the latest trends and find
          something special for yourself.
          Shop your favorite products at Purple Store!
        </p>

        <Link to="/products" className="shop-btn">
          <ShoppingBag size={19} />
          Shop Now
        </Link>

      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
          alt="Purple Store Shopping"
        />
      </div>

    </section>
  )
}

export default Home
