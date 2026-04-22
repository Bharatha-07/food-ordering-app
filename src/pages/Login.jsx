import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../styles/auth.css'
import { useFoods } from '../context/FoodContext'

const Login = () => {
  const { login } = useFoods()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    // get users array
    const users_array = JSON.parse(localStorage.getItem('users_array')) || []

    // find user matching both email and password
    const existingUser = users_array.find(
      user => user.email === formData.email && user.password === formData.password
    )

    // no match found
    if (!existingUser) {
      setError('Invalid email or password.')
      return
    }

    // login success - save logged in user
    localStorage.setItem('loggedInUser', JSON.stringify(existingUser))

    login()
    navigate('/home')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h1 className="auth-heading">Welcome Back</h1>
        <p className="auth-subheading">Login to your account</p>

        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleLogin}>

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
              placeholder="Your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="auth-btn">Login</button>

        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup" className="auth-link">Sign Up</Link>
        </p>

      </div>
    </div>
  )
}

export default Login