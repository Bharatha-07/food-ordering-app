import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/footer.css'

const Footer = () => {
  return (
    <footer className="footer">

      {/* Top section */}
      <div className="footer-top">

        {/* Brand - left */}
        <div className="footer-brand">
          <Link to="/home" className="footer-logo">
            🍔 FoodApp <span className="logo-dot" />
          </Link>
          <p className="footer-tagline">
            Fresh meals delivered fast. Made with real ingredients, for real people.
          </p>
        </div>

        {/* Pages - middle */}
        <div className="footer-col">
          <h4 className="footer-heading">Pages</h4>
          <ul className="footer-links">
            <li><Link to="/home"   className="footer-link">Home</Link></li>
            <li><Link to="/about"  className="footer-link">About</Link></li>
            <li><Link to="/login"  className="footer-link">Login</Link></li>
            <li><Link to="/signup" className="footer-link">Sign Up</Link></li>
          </ul>
        </div>

        {/* Contact - right */}
        <div className="footer-col">
          <h4 className="footer-heading">Contact</h4>
          <ul className="footer-links">
            <li><a href="mailto:support@foodapp.com" className="footer-link">support@foodapp.com</a></li>
            <li><a href="tel:+1234567890"            className="footer-link">+1 234 567 890</a></li>
            <li><a href="#"                          className="footer-link">Instagram</a></li>
            <li><a href="#"                          className="footer-link">Twitter</a></li>
          </ul>
        </div>

      </div>

      {/* Divider */}
      <hr className="footer-divider" />

      {/* Bottom section */}
      <div className="footer-bottom">
        <p>© 2025 FoodApp. All rights reserved.</p>
        <p>Made with <span className="footer-heart">♥</span> for food lovers</p>
      </div>

    </footer>
  )
}

export default Footer