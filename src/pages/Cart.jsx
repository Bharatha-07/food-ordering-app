import React from 'react'
import { useFoods } from '../context/FoodContext'
import { useNavigate } from 'react-router-dom'
import '../styles/cart.css'

const Cart = () => {
    const { cart, removeFromCart, updateQuantity } = useFoods()
    const navigate = useNavigate()

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

    if (cart.length === 0) return (
        <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything yet.</p>
            <button className="cart-empty-btn" onClick={() => navigate('/home')}>
                Browse Food
            </button>
        </div>
    )

    return (
        <div className="cart-header">

            <div className="cart-page">
                <button className="cart-back-btn" onClick={() => navigate(-1)}>← Back</button>
                <h2 className="cart-heading">Your Cart 🛒</h2>
                <p className="cart-subheading">{totalItems} item{totalItems > 1 ? 's' : ''} in your cart</p>

                {cart.map(item => (
                    <div key={item.id} className="cart-item">
                        <img src={item.image} alt={item.name} className="cart-item-image" />

                        <div className="cart-item-info">
                            <h3 className="cart-item-name">{item.name}</h3>
                            <span className="cart-item-category">{item.category}</span>
                        </div>

                        <div className="cart-item-pricing">
                            <span className="cart-item-price">₹{item.price}</span>
                            <div className="cart-qty-controls">
                                <button
                                    className="cart-qty-btn"
                                    onClick={() => {
                                        if (item.quantity === 1) {
                                            removeFromCart(item.id)
                                        } else {
                                            updateQuantity(item.id, item.quantity - 1)
                                        }
                                    }}
                                >−</button>
                                <span className="cart-qty-value">{item.quantity}</span>
                                <button
                                    className="cart-qty-btn"
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                >+</button>
                            </div>
                            <span className="cart-item-subtotal">₹{item.price * item.quantity}</span>
                        </div>
                        <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>
                            ✕
                        </button>
                    </div>
                ))}

                <div className="cart-summary">
                    <div className="cart-summary-row">
                        <span>Subtotal ({totalItems} items)</span>
                        <span>₹{total}</span>
                    </div>
                    <div className="cart-summary-row">
                        <span>Delivery</span>
                        <span style={{ color: '#4caf50' }}>Free</span>
                    </div>
                    <div className="cart-summary-row total">
                        <span className="cart-total-label">Total</span>
                        <span className="cart-total-amount">₹{total}</span>
                    </div>
                </div>

                <button className="cart-checkout-btn">
                    Proceed to Checkout →
                </button>
            </div>
        </div>

    )
}

export default Cart