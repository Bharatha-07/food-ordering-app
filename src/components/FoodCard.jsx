import React from 'react'
import '../styles/foodcard.css'
import { useNavigate } from 'react-router-dom'

const FoodCard = (props) => {

    const { name, category, image, price, promoted, description, id } = props.food
    const navigate = useNavigate()

    return (
        <div className="food-card">

            {/* promoted badge */}
            {promoted && (
                <span className="food-card-badge">Featured</span>
            )}

            {/* image */}
            <div className="food-card-image-wrapper">
                <img
                    src={image}
                    alt={name}
                    className="food-card-image"
                />
            </div>

            {/* body */}
            <div className="food-card-body">

                {/* name and category */}
                <div className="food-card-top">
                    <h2 className="food-card-name">{name}</h2>
                    <span className="food-card-category">{category}</span>
                </div>

                {/* description */}
                <p className="food-card-desc">{description}</p>

                {/* price and button */}
                <div className="food-card-footer">
                    <span className="food-card-price">₹{price}</span>
                    <button className="food-card-btn" onClick={() => navigate(`/food/${id}`)}>
                        View Details
                    </button>
                </div>

            </div>

        </div>
    )
}

export default FoodCard