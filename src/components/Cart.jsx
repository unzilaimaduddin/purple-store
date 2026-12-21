
import React from 'react'
import { Link } from 'react-router-dom'
import './Cart.css'

function Cart({ cart, setCart }) {

  const updateQuantity = (index, change) => {
    const updatedCart = cart.map((item, i) => {
      if (i === index) {
        return {
          ...item,
          quantity: item.quantity + change
        }
      }
      return item
    })

    setCart(updatedCart.filter(item => item.quantity > 0))
  }

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((item, i) => i !== index)
    setCart(updatedCart)
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <section className="cart">

      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (

        <p className="empty-cart">Your cart is empty!</p>

      ) : (

        cart.map((item, index) => (

          <div className="cart-item" key={item.id}>

            <img
              src={item.image}
              alt={item.name}
              className="cart-image"
            />

            <div className="cart-item-info">

              <h3>{item.name}</h3>

              <p>Category: {item.category}</p>

              <p>Price: ${item.price}</p>

              <div className="quantity-control">

                <button onClick={() => updateQuantity(index, -1)}>
                  -
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => updateQuantity(index, 1)}>
                  +
                </button>

              </div>

              <p className="subtotal">
                Subtotal: ${item.price * item.quantity}
              </p>

            </div>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(index)}
            >
              Remove
            </button>

          </div>

        ))

      )}

      <div className="order-summary">

        <h3>Order Summary</h3>

        <h3 className="total-price">
          Total: ${total}
        </h3>

        {cart.length > 0 && (
          <Link to="/checkout" className="checkout-btn">
            Proceed to Checkout
          </Link>
        )}

      </div>

    </section>
  )
}

export default Cart
