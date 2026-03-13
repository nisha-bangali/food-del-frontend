import React, { useContext } from 'react'
import { StoreContext } from '../context/StoreContext'

const FoodCard = ({item, key}) => {
  const {cartItem, addToCart, removeFromCart, url} = useContext(StoreContext)

  return (
     <div
            key={key}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-transform hover:-translate-y-1"
          >
            {/* Image */}
            <div className="relative w-full h-48">
              <img
                src={url + "/images/" + item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info Section */}
            <div className="p-4 flex flex-col justify-between h-40">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 truncate">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between mt-3">
                <span className="text-lg font-bold text-red-500">
                  ${item.price}
                </span>
               {
                !cartItem[item._id] ?  
                <button onClick={()=> addToCart(item._id)}
                 className="bg-orange-500 text-white text-sm px-3 py-1.5 rounded-lg hover:bg-orange-600 transition">
                  Add to Cart
                </button>
                : <div className="flex items-center gap-4 bg-gray-200 px-3 py-1.5 rounded-lg">
                    <h4 onClick={()=> removeFromCart(item._id)} className='font-bold text-red-500 text-lg cursor-pointer'>-</h4>
                    <p>{cartItem[item._id]}</p>
                    <h4 onClick={()=> addToCart(item._id)} className='font-bold text-green-500 text-lg cursor-pointer'>+</h4>
                </div>
               }
              </div>
            </div>
          </div>
  )
}

export default FoodCard
