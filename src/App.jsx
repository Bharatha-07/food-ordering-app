import './App.css'
import About from './components/About'
import Footer from './components/Footer'
import Home from './components/Home'
import Navbar from "./components/Navbar"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import FoodDetail from './components/FoodDetail'
import { Routes, Route, Navigate } from "react-router-dom"
import { useState } from 'react'
import Cart from './pages/Cart'

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path="/" element={<Navigate to="/signup" replace />} />
        <Route path="/food/:id" element={<FoodDetail />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
