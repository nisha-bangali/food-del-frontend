import React, { useContext, useEffect, useState } from 'react'
import { StoreContext } from '../context/StoreContext'
import axios from 'axios'
import parcelIcon from "../assets/parcel_icon.png"
const MyOrders = () => {

    const [data, setData] = useState([])
    const {url, token} = useContext(StoreContext)

    const fetchOrders = async ()=>{
        const response = await axios.post(url + "/api/order/userorders", {}, {headers:{token}})
        if(response.data.success){
            setData(response.data.orders)
        }
    }

    useEffect(()=>{
        if(token){
            fetchOrders()
        }
    },[token])


  return (
  <div className="p-6 md:p-10">
    <h2 className="text-2xl font-bold mb-6 text-gray-800">My Orders</h2>

    <div className="grid gap-6">
      {data.map((order, index) => (
        <div
          key={index}
          className="border p-5 rounded-xl shadow-sm hover:shadow-md transition bg-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          {/* Left Section - Icon + Items */}
          <div className="flex items-start gap-4">
            <img
              src={parcelIcon}
              alt=""
              className="w-14 h-14 p-3 bg-amber-100 rounded-full"
            />

            <div>
              <p className="text-gray-700 font-medium">
                {order.items.map((item, i) =>
                  i === order.items.length - 1
                    ? `${item.name} x ${item.quantity}`
                    : `${item.name} x ${item.quantity}, `
                )}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Items: {order.items.length}
              </p>
            </div>
          </div>

          {/* Middle - Amount */}
          <p className="text-lg font-semibold text-gray-800">
            ₹{order.amount}.00
          </p>

          {/* Status */}
          <p className="flex items-center gap-2 text-sm">
            <span
              className={`text-lg ${
                order.status === "Delivered"
                  ? "text-green-600"
                  : order.status === "Out for Delivery"
                  ? "text-blue-600"
                  : "text-amber-500"
              }`}
            >
              ●
            </span>
            <b className="text-gray-700">{order.status}</b>
          </p>

          {/* Track Button */}
          <button onClick={fetchOrders}
           className="px-4 py-2 rounded-lg bg-amber-200 text-black font-medium hover:bg-amber-300 transition cursor-pointer">
            Track Order
          </button>
        </div>
      ))}
    </div>
  </div>
);

}

export default MyOrders
