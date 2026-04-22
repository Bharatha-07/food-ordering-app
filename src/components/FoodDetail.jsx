import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import '../styles/fooddetail.css'
import { useFoods } from '../context/FoodContext'

const FoodDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { foods, loading, addToCart } = useFoods()
  const [quantity, setQuantity] = useState(1)

  const food = foods.find(f => String(f.id) === String(id))

  if (loading) return (
    <div className="food-detail">
      <div className="food-detail-loading">Loading...</div>
    </div>
  )

  if (!food) return (
    <div className="food-detail">
      <div className="food-detail-loading">Item not found.</div>
    </div>
  )
  return (
    <div className="food-detail">

      <button className="food-detail-back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="food-detail-card">

        {/* Image */}
        <div className="food-detail-image-wrapper">
          <img src={food.image} alt={food.name} className="food-detail-image" />
          {food.promoted && <span className="food-detail-badge">Featured</span>}
        </div>

        {/* Info */}
        <div className="food-detail-info">
          <span className="food-detail-category">{food.category}</span>
          <h1 className="food-detail-name">{food.name}</h1>
          <p className="food-detail-desc">{food.description}</p>

          <div className="food-detail-divider" />
          <div className="food-detail-price">₹{food.price}</div>

          {/* Quantity */}
          <div className="food-detail-qty">
            <span className="food-detail-qty-label">Qty:</span>
            <div className="qty-controls">
              <button className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
              <span className="qty-value">{quantity}</span>
              <button className="qty-btn" onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
          </div>

          <button className="food-detail-btn" onClick={() => addToCart(food, quantity)}>
            🛒 Add to Cart
          </button>
        </div>

      </div>
    </div>
  )
}

export default FoodDetail
