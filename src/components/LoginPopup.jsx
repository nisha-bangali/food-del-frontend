import React, { useContext, useState } from "react";
import { StoreContext } from "../context/StoreContext";
import axios from 'axios'

const LoginPopup = ({ setIsLoginPopupOpen }) => {
  const [currentState, setCurrentState] = useState("Sign Up");
  const { url, setToken } = useContext(StoreContext)

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",

  })

  const onChangehandler = (e) => {
    const name = e.target.name
    const value = e.target.value;
    setData(data => ({ ...data, [name]: value }))
  }

  const onLogin = async (e) => {
    e.preventDefault()
    let newUrl = url;
    if(currentState === "Login"){
      newUrl += "/api/user/login"
    }
    else{
      newUrl += "/api/user/register"
    }

    const response = await axios.post(newUrl, data)
    if(response.data.success){
      setToken(response.data.token)
      localStorage.setItem("token", response.data.token)
      setIsLoginPopupOpen(false)
    }
    else{
      alert(response.data.message)
    }

  }


  return (
    // Overlay with transparent white & background blur
    <div className="fixed inset-0 backdrop-blur-xs bg-white/10 flex justify-center items-center z-50">
      {/* Popup Card */}
      <form onSubmit={onLogin}
      className="bg-white/80 backdrop-blur-xl w-11/12 sm:w-[400px] rounded-2xl shadow-2xl p-6 relative border border-white/40">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{currentState}</h2>
          <i
            className="fa-solid fa-xmark text-gray-600 text-xl cursor-pointer hover:text-red-500 transition"
            onClick={() => setIsLoginPopupOpen(false)}
          ></i>
        </div>

        {/* Input Fields */}
        <div className="flex flex-col gap-4 mb-6">
          {currentState === "Sign Up" && (
            <input
              type="text"
              placeholder="Your Name"
              required
              name="name"
              onChange={onChangehandler}
              value={data.name}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none bg-white/70 backdrop-blur-sm"
            />
          )}
          <input
            type="email"
            placeholder="Your Email"
            required
            name="email"
            onChange={onChangehandler}
            value={data.email}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none bg-white/70 backdrop-blur-sm"
          />
          <input
            type="password"
            placeholder="Password"
            required
            name="password"
            onChange={onChangehandler}
            value={data.password}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none bg-white/70 backdrop-blur-sm"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-amber-500 text-white font-semibold py-2 rounded-lg hover:bg-amber-600 transition duration-300"
        >
          {currentState === "Sign Up" ? "Create Account" : "Login"}
        </button>

        {/* Terms Checkbox */}
        <div className="flex items-start gap-2 mt-4 text-sm text-gray-600">
          <input type="checkbox" required className="mt-1 accent-amber-500" />
          <p>
            By continuing, I agree to the{" "}
            <span className="text-amber-600 font-medium cursor-pointer hover:underline">
              Terms of Use
            </span>{" "}
            &{" "}
            <span className="text-amber-600 font-medium cursor-pointer hover:underline">
              Privacy Policy
            </span>
            .
          </p>
        </div>

        {/* Toggle between Login and Signup */}
        <div className="mt-6 text-center text-gray-700 text-sm">
          {currentState === "Login" ? (
            <p>
              Create a new account?{" "}
              <span
                onClick={() => setCurrentState("Sign Up")}
                className="text-amber-600 font-medium cursor-pointer hover:underline"
              >
                Click here
              </span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span
                onClick={() => setCurrentState("Login")}
                className="text-amber-600 font-medium cursor-pointer hover:underline"
              >
                Login here
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default LoginPopup;
