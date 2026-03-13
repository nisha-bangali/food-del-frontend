import React, { useContext, useEffect, useState } from "react";
import { StoreContext } from "../context/StoreContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {
    const { getTotalCartAmount, token, food_list, cartItem, url } = useContext(StoreContext);

    const [data, setData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
        phone: "",
    })

    const navigate = useNavigate()

    const onChangeHandler = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setData((data) => ({ ...data, [name]: value }));
    }

  
const placeOrder = async (e)=>{
    e.preventDefault();
    let orderItems = []
    food_list.map((item) =>{
        if(cartItem[item._id] > 0){
            let itemInfo = item;
            itemInfo["quantity"] = cartItem[item._id];
            orderItems.push(itemInfo);
        }
    })
    let orderData = {
        address: data,
        items: orderItems,
        amount: getTotalCartAmount() + 2, // including delivery fee

    }
    let response = await axios.post(url +"/api/order/place", orderData, {headers: {token}})
    // console.log(response.data);
    
    if(response.data.success){
        alert("Order placed successfully!");
        navigate(`/verify?success=true&orderId=${response.data.orderId}`);
    }
    else{
        alert("Failed to place order. Please try again.");
        navigate(`/verify?success=false&orderId=${response.data.orderId}`);

    }

}

useEffect(()=>{
    if(!token){
        navigate("/cart")
    }else if(getTotalCartAmount() === 0){
        navigate("/cart")
    }
},[token])

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-5 md:px-10">
            <form onSubmit={placeOrder}
             className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-7xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
                {/* Left - Delivery Info */}
                <div>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                        Delivery Information
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="First name"
                            name="firstName"
                            onChange={onChangeHandler}
                            value={data.firstName}
                            required
                            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-amber-500"
                        />
                        <input
                            type="text"
                            placeholder="Last name"
                            name="lastName"
                            onChange={onChangeHandler}
                            value={data.lastName}
                            required
                            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <input
                        type="email"
                        placeholder="Email address"
                        name="email"
                        onChange={onChangeHandler}
                        value={data.email}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg mt-4 focus:outline-none focus:border-amber-500"
                    />
                    <input
                        type="text"
                        placeholder="Street"
                        name="street"
                        onChange={onChangeHandler}
                        value={data.street}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg mt-4 focus:outline-none focus:border-amber-500"
                    />

                    <div className="grid grid-cols-2 gap-4 mt-4">
                        <input
                            type="text"
                            placeholder="City"
                            name="city"
                            onChange={onChangeHandler}
                            value={data.city}
                            required
                            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-amber-500"
                        />
                        <input
                            type="text"
                            placeholder="State"
                            name="state"
                            onChange={onChangeHandler}
                            value={data.state}
                            required
                            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-4">
                        <input
                            type="text"
                            placeholder="Zip code"
                            name="zipCode"
                            onChange={onChangeHandler}
                            value={data.zipCode}
                            required
                            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-amber-500"
                        />
                        <input
                            type="text"
                            placeholder="Country"
                            name="country"
                            onChange={onChangeHandler}
                            value={data.country}
                            required
                            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <input
                        type="text"
                        placeholder="Phone number"
                        name="phone"
                        onChange={onChangeHandler}
                        value={data.phone}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg mt-4 focus:outline-none focus:border-amber-500"
                    />
                </div>

                {/* Right - Billing Details */}
                <div className="bg-gray-50 rounded-2xl p-6 shadow-md">
                    <h4 className="text-xl font-semibold mb-6 text-gray-800 text-center">
                        Billing Summary
                    </h4>

                    <div className="space-y-4 mb-6">
                        <div className="flex justify-between text-lg">
                            <p className="text-gray-600">Subtotal</p>
                            <p className="font-medium">${getTotalCartAmount()}</p>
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

                    <button
                        type="submit"
                        className="w-full bg-amber-500 text-white py-3 rounded-lg font-semibold hover:bg-amber-600 transition-all duration-300"
                    >
                        Proceed to Payment
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PlaceOrder;
