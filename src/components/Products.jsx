
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Products.css'
import products from './ProductsData.js'

function Products({ cart, setCart, search = '' }) {

  const [category, setCategory] = useState('All')

  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    )

    if (existingProduct) {

      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

      setCart(updatedCart)

    } else {

      setCart([...cart, { ...product, quantity: 1 }])

    }
  }

  const filteredProducts = products.filter((product) => {

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || product.category === category

    return matchesSearch && matchesCategory
  })

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <section className="products">

      <h2>Our Products</h2>

      <div className="category-filter">

        {[
          'All',
          'Bags',
          'Shoes',
          'Clothes',
          'Jewelry',
          'Electronics',
          'Accessories'
        ].map((item) => (

          <button
            key={item}
            className={category === item ? 'active' : ''}
            onClick={() => setCategory(item)}
          >
            {item === 'All' ? 'All Products' : item}
          </button>

        ))}

      </div>

      <p className="cart-count">
        Shopping Cart Items: {cartCount}
      </p>

      <div className="product-container">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <div className="product-card" key={product.id}>

              <img
                src={product.image}
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p className="product-price">
                ${product.price}
              </p>

              <button
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

              <Link
                to={`/product/${product.id}`}
                className="details-btn"
              >
                View Details
              </Link>

            </div>

          ))

        ) : (

          <p className="no-products">
            No products found!
          </p>

        )}

      </div>

    </section>
  )
}

export default Products
