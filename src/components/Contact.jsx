
import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import './Contact.css'

function Contact() {
  return (
    <section className="contact">

      <h1>Contact Us</h1>

      <p className="contact-subtitle">
        Have any questions? We'd love to hear from you!
      </p>

      <div className="contact-info">

        <div className="contact-item">
          <Mail size={25} />
          <h3>Email</h3>
          <p>purplestore@gmail.com</p>
        </div>

        <div className="contact-item">
          <Phone size={25} />
          <h3>Phone</h3>
          <p>+92 *********</p>
        </div>

        <div className="contact-item">
          <MapPin size={25} />
          <h3>Address</h3>
          <p>Karachi, Pakistan</p>
        </div>

      </div>

    </section>
  )
}

export default Contact
