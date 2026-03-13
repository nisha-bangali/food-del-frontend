import React, { useContext, useState } from "react";
import logo from "../assets/logo.png";
import profileImage from "../assets/profile_img.jpg";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";

const Navbar = ({ setIsLoginPopupOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showMobileDropdown, setShowMobileDropdown] = useState(false);

  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate()

  const logOut = ()=>{
    localStorage.removeItem('token')
    setToken("")
    navigate("/")

  }

  return (
    <nav className="flex items-center justify-between sticky top-0 z-50 bg-white px-6 py-3">
      
      {/* Logo */}
      <Link to="/">
        <img src={logo} alt="logo" className="w-36 h-16 object-contain" />
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-6 lg:gap-8 text-md lg:text-lg font-medium">
        <Link to="/" className="hover:text-amber-600 transition">Home</Link>
        <a href="#menu" className="hover:text-amber-600 transition">Menu</a>
        <a href="#mobile" className="hover:text-amber-600 transition">Mobile App</a>
        <a href="#footer" className="hover:text-amber-600 transition">Contact Us</a>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">

        {/* Search Icon */}
        <div className="cursor-pointer">
          <img
            src="https://png.pngtree.com/png-vector/20190725/ourmid/pngtree-vector-search-icon-png-image_1577360.jpg"
            alt="search"
            className="w-7 md:w-9"
          />
        </div>

        {/* Cart */}
        <div className="cursor-pointer relative">
          <Link to="/cart">
            <img
              src="https://png.pngtree.com/png-vector/20221030/ourmid/pngtree-shop-cart-icon-symbol-simple-design-website-e-shop-basket-vector-png-image_40022350.jpg"
              alt="cart"
              className="w-8 md:w-10"
            />
          </Link>

          {/* Cart Dot */}
          {getTotalCartAmount() > 0 && (
            <div className="w-2 h-2 bg-amber-500 absolute top-0 -right-1 rounded-full"></div>
          )}
        </div>

        {/* User Authentication (Desktop) */}
        {!token ? (
          <button
            onClick={() => setIsLoginPopupOpen(true)}
            className="hidden md:block border border-amber-500 rounded-3xl py-2 px-4 hover:bg-amber-100 transition"
          >
            Sign In
          </button>
        ) : (
          <div className="relative group cursor-pointer hidden md:block">
            <img
              className="w-10 h-10 rounded-full border-2 border-amber-500 object-cover"
              src={profileImage}
              alt="profile"
            />

            {/* Dropdown */}
            <ul className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <li onClick={()=> navigate("/myorders")} className="px-4 py-2 hover:bg-amber-100 cursor-pointer">
                Orders
              </li>
              <hr className="my-1" />
              <li onClick={logOut}
               className="px-4 py-2 hover:bg-amber-100 cursor-pointer">
                Logout
              </li>
            </ul>
          </div>
        )}

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center space-y-1"
        >
          <span className="w-6 h-0.5 bg-gray-700"></span>
          <span className="w-6 h-0.5 bg-gray-700"></span>
          <span className="w-6 h-0.5 bg-gray-700"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-white shadow-md flex flex-col items-center space-y-4 py-4 md:hidden">

          <a href="#" className="text-lg hover:text-amber-600" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#menu" className="text-lg hover:text-amber-600" onClick={() => setIsOpen(false)}>Menu</a>
          <a href="#mobile" className="text-lg hover:text-amber-600" onClick={() => setIsOpen(false)}>Mobile App</a>
          <a href="#footer" className="text-lg hover:text-amber-600" onClick={() => setIsOpen(false)}>Contact Us</a>

          {/* Authentication (Mobile) */}
          {!token ? (
            <button
              className="border border-amber-500 rounded-3xl py-2 px-6 hover:bg-amber-100 transition"
              onClick={() => {
                setIsLoginPopupOpen(true);
                setIsOpen(false);
              }}
            >
              Sign In
            </button>
          ) : (
            <div className="flex flex-col items-center relative">
              <img
                className="w-14 h-14 rounded-full border-2 border-amber-500 object-cover cursor-pointer"
                src={profileImage}
                alt="profile"
                onClick={() => setShowMobileDropdown(!showMobileDropdown)}
              />

              {/* Mobile Profile Dropdown */}
              {showMobileDropdown && (
                <ul className="mt-3 w-48 bg-white shadow-lg rounded-xl py-2 text-center">
                  <li className="px-4 py-2 hover:bg-amber-100 cursor-pointer">Orders</li>
                  <hr className="my-1" />
                  <li onClick={logOut} className="px-4 py-2 hover:bg-amber-100 cursor-pointer">Logout</li>
                </ul>
              )}
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
