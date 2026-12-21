
import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import products from './productsData.js'
import './ProductDetails.css'

function ProductDetails({ cart, setCart }) {

  const { id } = useParams()

  const [quantity, setQuantity] = useState(1)

  const product = products.find(
    (item) => item.id === Number(id)
  )

  const addToCart = () => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    )

    if (existingProduct) {

      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      )

      setCart(updatedCart)

    } else {

      setCart([...cart, { ...product, quantity }])

    }
  }

  if (!product) {

    return (
      <section className="product-details">
        <h2>Product Not Found!</h2>
        <Link to="/products">
          Back to Products
        </Link>
      </section>
    )
  }

  return (
    <section className="product-details">

      <h2>Product Details</h2>

      <div className="details-card">

        <img
          src={product.image}
          alt={product.name}
        />

        <h3>{product.name}</h3>

        <p>Category: {product.category}</p>

        <div className="product-description">

          <strong>Description:</strong>

          <p>{product.description}</p>

        </div>

        <p>Price: ${product.price}</p>

        <div className="quantity-selector">

          <button
            onClick={() => setQuantity(
              quantity > 1 ? quantity - 1 : 1
            )}
          >
            −
          </button>

          <span>{quantity}</span>

          <button
            onClick={() => setQuantity(quantity + 1)}
          >
            +
          </button>

        </div>

        <p>
          Total Price: ${product.price * quantity}
        </p>

        <button
          onClick={addToCart}
          className="add-cart-btn"
        >
          Add to Cart
        </button>

        <Link
          to="/products"
          className="back-btn"
        >
          Back to Products
        </Link>

      </div>

    </section>
  )
}

export default ProductDetails
