
import React, { useState } from 'react'
import './Checkout.css'

function Checkout({ cart, setCart }) {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState('Cash on Delivery')
  const [message, setMessage] = useState('')

  const total = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const handleSubmit = (e) => {
    e.preventDefault()

    if (cart.length === 0) {
      setMessage('Your cart is empty!')
      return
    }

    setMessage(
      `Thank you ${name}! Your order has been placed successfully. Payment: ${payment}`
    )

    setCart([])
    setName('')
    setEmail('')
    setAddress('')
    setPayment('Cash on Delivery')
  }

  return (
    <section className="checkout">

      <h2>Checkout</h2>

      <div className="order-summary">
        <h3>Order Summary</h3>

        {cart.map((item) => (
          <div className="summary-item" key={item.id}>

            <img
              src={item.image}
              alt={item.name}
              className="checkout-image"
            />

            <div className="summary-info">
              <h4>{item.name}</h4>
              <p>Quantity: {item.quantity}</p>
              <p>Price: ${item.price}</p>
              <p className="summary-subtotal">
                Subtotal: ${item.price * item.quantity}
              </p>
            </div>

          </div>
        ))}

        <h3 className="checkout-total">Total: ${total}</h3>
      </div>

      <form onSubmit={handleSubmit}>

        <h3>Customer Details</h3>

        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter Your Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <h3>Select Payment Method</h3>

        <select
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
        >
          <option value="Cash on Delivery">Cash on Delivery</option>
          <option value="Bank Transfer">Bank Transfer</option>
        </select>

        <button type="submit" disabled={cart.length === 0}>
          Place Order
        </button>

      </form>

      {message && <h3 className="success-message">{message}</h3>}

    </section>
  )
}

export default Checkout
