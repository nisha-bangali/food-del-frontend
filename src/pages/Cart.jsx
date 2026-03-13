import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
    const { cartItem, food_list, removeFromCart, getTotalCartAmount, url } = useContext(StoreContext);

    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-10">
            {/* Title */}
            {/* <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Your Cart
      </h2> */}

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                {/* Table Header */}
                <div className="hidden md:grid grid-cols-6 text-center font-semibold text-gray-700 bg-gray-100 py-4 px-6">
                    <p>Item</p>
                    <p>Title</p>
                    <p>Price</p>
                    <p>Quantity</p>
                    <p>Total</p>
                    <p>Remove</p>
                </div>

                <hr className="hidden md:block border-gray-200" />

                {/* Cart Items */}
                <div className="divide-y divide-gray-200">
                    {food_list.map((item) => {
                        if (cartItem[item._id] > 0) {
                            return (
                                <div
                                    key={item._id}
                                    className="grid grid-cols-2 md:grid-cols-6 items-center py-4 px-6 hover:bg-gray-50 transition"
                                >
                                    {/* Item Image */}
                                    <div className="flex justify-center">
                                        <img
                                            src={url + "/images/" + item.image}
                                            alt={item.name}
                                            className="w-26 h-20 object-cover rounded-lg shadow-sm"
                                        />
                                    </div>

                                    {/* Title */}
                                    <p className="text-gray-800 font-medium text-center">
                                        {item.name}
                                    </p>

                                    {/* Price */}
                                    <p className="text-gray-600 text-center">
                                        ${item.price}
                                    </p>

                                    {/* Quantity */}
                                    <p className="text-gray-800 font-medium text-center">
                                        {cartItem[item._id]}
                                    </p>

                                    {/* Total */}
                                    <p className="text-gray-800 font-semibold text-center">
                                        ${item.price * cartItem[item._id]}
                                    </p>

                                    {/* Remove */}
                                    <div className="flex justify-center">
                                        <button
                                            onClick={() => removeFromCart(item._id)}
                                            className="text-red-500 hover:text-red-600 text-lg"
                                        >
                                            <i className="fa-solid fa-xmark"></i>
                                        </button>
                                    </div>
                                </div>
                            );
                        }
                        return null;
                    })}
                </div>
            </div>

            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg mt-10 p-6 sm:p-10 text-gray-800">
                {/* Title */}
                <h3 className="text-2xl font-semibold mb-8 text-center text-gray-800">
                    🧾 Order Summary
                </h3>

                {/* Two-Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Left Column - Order Summary */}
                    <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
                        <h4 className="text-xl font-semibold mb-4 text-gray-800">
                            Billing Details
                        </h4>

                        <div className="space-y-3 mb-5">
                            <div className="flex justify-between text-lg">
                                <p className="text-gray-600">Subtotal</p>
                                <p className="font-medium">
                                    ${getTotalCartAmount()}
                                </p>
                            </div>
                            <div className="flex justify-between text-gray-600 text-sm">
                                <p>Delivery Fee</p>
                                <p> ${getTotalCartAmount() === 0 ? 0 : 2} </p>
                            </div>
                            <hr className="border-gray-200" />
                            <div className="flex justify-between text-lg font-bold">
                                <p>Total</p>
                                <p>
                                    ${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}
                                </p>
                            </div>
                        </div>

                        <button onClick={() => navigate("/placeorder")}
                            className="w-full bg-amber-500 text-white py-3 rounded-lg font-semibold hover:bg-amber-600 transition-all duration-200">
                            Proceed to Checkout
                        </button>
                    </div>

                    {/* Right Column - Promo Code */}
                    <div className="bg-amber-50 rounded-xl p-6 border border-amber-100 shadow-sm flex flex-col justify-between">
                        <div>
                            <h4 className="text-xl font-semibold mb-4 text-gray-800">
                                💡 Have a Promo Code?
                            </h4>
                            <p className="text-gray-700 text-sm mb-4">
                                Enter your promo code below to get exclusive discounts.
                            </p>

                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Enter promo code"
                                    className="grow border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-400 outline-none text-gray-700"
                                />
                                <button className="bg-amber-500 text-white px-5 py-2 rounded-lg hover:bg-amber-600 transition">
                                    Apply
                                </button>
                            </div>
                        </div>

                        <div className="text-xs text-gray-500 mt-6">
                            * Only one promo code can be applied per order.
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Cart;
