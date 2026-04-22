import React, { useEffect, useState } from 'react'
import FoodCard from './FoodCard'
import '../styles/food-card-parent.css'
import { useFoods } from '../context/FoodContext'


const ShimmerCard = () => (
  <div className="bg-white rounded-2xl shadow-md overflow-hidden">
    {/* Image shimmer */}
    <div className="w-full h-48 bg-gray-200 " />

    <div className="p-4">
      {/* Name + Category shimmer */}
      <div className="flex justify-between items-center mb-2">
        <div className="h-5 w-32 bg-gray-200 rounded animate-pulse" />
        <div className="h-5 w-16 bg-gray-200 rounded-full animate-pulse" />
      </div>

      {/* Rating shimmer */}
      <div className="h-4 w-20 bg-gray-200 rounded animate-pulse mb-3" />

      {/* Price + Button shimmer */}
      <div className="flex justify-between items-center">
        <div className="h-6 w-12 bg-gray-200 rounded animate-pulse" />
        <div className="h-8 w-24 bg-gray-200 rounded-full animate-pulse" />
      </div>
    </div>
  </div>
)

const FoodCards = () => {

  const { foods, loading } = useFoods()

  return (
    <div className='foodlist-grid'>
      {
        loading
          ? Array(8).fill(0).map((_, i) => <ShimmerCard key={i} />)
          : foods.map(food => (
            <FoodCard key={food.id} food={food} />
          ))
      }
    </div>
  )
}

export default FoodCards
