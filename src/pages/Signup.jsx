import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../styles/auth.css'

const Signup = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSignup = (e) => {
    e.preventDefault()
    setError('')

    // check if user already exists
    const users_array = JSON.parse(localStorage.getItem("users_array")) || []

    const existingUser = users_array.find(user => user.email === formData.email)

    if (existingUser) {
      setError('An account with this email already exists.')
      return
    }

    // add new user to the array
    const updatedUsers = [...users_array, {
      name: formData.name,
      email: formData.email,
      password: formData.password
    }]

    // save updated array back — NOT formData.email as key
    localStorage.setItem("users_array", JSON.stringify(updatedUsers))

    // redirect to login
    navigate('/login')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h1 className="auth-heading">Create Account</h1>
        <p className="auth-subheading">Sign up to get started</p>

        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleSignup}>

          <div className="auth-field">
            <label className="auth-label">Name</label>
            <input
              className="auth-input"
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">Email</label>
            <input
              className="auth-input"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">Password</label>
            <input
              className="auth-input"
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="auth-btn">Sign Up</button>

        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login" className="auth-link">Login</Link>
        </p>

      </div>
    </div>
  )
}

export default Signup 

  