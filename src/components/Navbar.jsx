import React, { useState, useEffect  } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import '../styles/navbar.css'
import { useFoods } from '../context/FoodContext'

const Navbar = () => {

  const { cart, logout } = useFoods()
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)
  const navigate = useNavigate()
  const location = useLocation()
  const [hamburgerMenu, setHamburgerMenu] = useState(false)
  const [loggedInUser, setLoggedInUser] = useState(null)

  // re-read localStorage every time the URL changes
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('loggedInUser'))
    setLoggedInUser(user)
  }, [location])   // location changes on every navigation

  const handleLogout = () => {
    logout()
    setLoggedInUser(null)    // update state so navbar re-renders immediately 
    navigate('/login')
  }

  return (
    <nav className="navbar">

      {/* Logo - left side */}
      <Link to="/home" className="navbar-logo">
        🍔 FoodApp <span className="logo-dot" />
      </Link>
      {/* Links - right side */}
      <ul className={`navbar-links ${hamburgerMenu ? "open" : ""}`} onClick={() => setHamburgerMenu(false)}>

        <li>
          <NavLink to="/home" className="nav-link">Home</NavLink>
        </li>

        <li>
          <NavLink to="/about" className="nav-link" >About</NavLink>
        </li>
        <li>
          <NavLink to="/cart" className="nav-link nav-cart">
            🛒
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </NavLink>
        </li>

        {/* show these only when NOT logged in */}
        {!loggedInUser && (
          <>
            <li><NavLink to="/login" className="nav-link nav-link-login">Login</NavLink></li>
            <li><NavLink to="/signup" className="nav-link nav-link-signup">Sign Up</NavLink></li>
          </>
        )}

        {/* show these only when logged in */}
        {loggedInUser && (
          <>
            <li>
              <span className="nav-username">Hi, {loggedInUser.name} 👋</span>
            </li>
            <li>
              <button className="nav-link nav-link-logout" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        )}
      </ul>

      <button className="hamburger" onClick={() => setHamburgerMenu(!hamburgerMenu)}>
        <span></span>
        <span></span>
        <span></span>
      </button>

    </nav>
  )
}

export default Navbar