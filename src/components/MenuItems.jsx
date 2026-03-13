import React, { useContext, useState } from 'react'
import { StoreContext } from '../context/StoreContext'
import FoodCard from './FoodCard'

const MenuItems = ({ category }) => {
  const { food_list } = useContext(StoreContext)

  return (
    <div className="px-6 py-8 bg-gray-50">
      <h2 className="text-3xl font-semibold text-center text-gray-800 mb-8">
        Top Dishes Near You
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {food_list.map((item, index) => {
          if (category === 'All' || item.category === category) {
            return <FoodCard key={index} item={item} />
          }
        })}
      </div>
    </div>
  )
}

export default MenuItems
